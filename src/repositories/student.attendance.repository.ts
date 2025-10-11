import { Fn } from "sequelize/types/utils";
import StudentAttenance from "../models/student.attendance.model";
import { Op, fn, col, literal, WhereOptions, where } from "sequelize";

// create a single attendance record
export const createAttendance = async (
    attendanceData: Partial<StudentAttenance>
) => {
    return await StudentAttenance.create(attendanceData);
};

// bulk create attendance records (useful for marking attendance for a class)
export const bulkCreateAttendance = async (
    rows: Partial<StudentAttenance>[]
) => {
    return await StudentAttenance.bulkCreate(rows, {
        validate: true,
        ignoreDuplicates: true,
    });
};

//get all attendance records
export const getAllAttendance = async (
    page: number = 1,
    pageSize: number = 50
) => {
    const offset = (page - 1) * pageSize;
    const limit = pageSize;

    const { rows, count } = await StudentAttenance.findAndCountAll({
        offset,
        limit,
        order: [["date", "DESC"]],
    });

    // return paginated result and metadata
    return { 
        data : rows,
        total: count,
        page,
        pageSize,
        totalPages: Math.ceil(count / pageSize)
     };
};

//get attendance by id
export const getAttendanceById = async (id: number) => {
    return await StudentAttenance.findByPk(id);
};

//update and attendance record
export const updateAttendance = async (
    id: number,
    attendanceData: Partial<StudentAttenance>
) => {
    const attendance = await StudentAttenance.findByPk(id);
    if (!attendance) throw new Error("Attendance record not found");
    return await attendance.update(attendanceData);
};

//delete an attendance record
export const deleteAttendance = async (id: number) => {
    const attendance = await StudentAttenance.findByPk(id);
    if (!attendance) throw new Error("Attendance record not found");
    return await attendance.destroy();
};

// Flexible search
// Filters : generateAdmissionNumber, rollNumber, fullName and date range (dateFrom, dateTo and date)
export const searchAttendance = async (filters: {
    admissionNumber?: string;
    rollNumber?: string;
    fullName?: string;
    date?: string;
    dateFrom?: string;
    dateTo?: string;
    page?: number;
    pageSize?: number;
}) => {
    const where: any = {};

    if (filters.admissionNumber) {
        where.admissionNumber = { [Op.iLike]: `%${filters.admissionNumber}%` };
    }

    if (filters.rollNumber) {
        where.rollNumber = { [Op.iLike]: `%${filters.rollNumber}%` };
    }

    //search by full name (firstName + lastName) or either firstName or lastName
    if (filters.fullName) {
        where[Op.or] = [
            { firstName: { [Op.iLike]: `%${filters.fullName}%` } },
            { lastName: { [Op.iLike]: `%${filters.fullName}%` } },
            where(
                fn("concat", col("firstName"), " ", col("lastName")),
                {
                    [Op.iLike]: `%${filters.fullName}%`
                }
            )
        ];
    }

    // Date range filter 
    if (filters.dateFrom && filters.dateTo) {
        where.date = { [Op.between]: [filters.dateFrom, filters.dateTo] };
    } else if (filters.dateFrom) {
        where.date = { [Op.gte]: filters.dateFrom };
    } else if (filters.dateTo) {
        where.date = { [Op.lte]: filters.dateTo };
    } else if (filters.date) {
        where.date = filters.date;
    }

    const page = filters.page && filters.page > 0 ? filters.page : 1;
    const pageSize = filters.pageSize && filters.pageSize > 0 ? filters.pageSize : 10;
    const offset = (page - 1)*pageSize;
    const limit = pageSize;

    const {rows, count} = await StudentAttenance.findAndCountAll({
        where,
        offset,
        limit,
        order : [["date", "DESC"]]
    });

    return {
        data: rows,
        total: count,
        page,
        pageSize,
        totalPages: Math.ceil(count/pageSize)
    };

};

/* Aggregates for attendance summary charts */

//weekly




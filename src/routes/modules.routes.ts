import { Router } from 'express';
import { Op, Transaction } from 'sequelize';
import { crudRouter, HttpError, assertOwned, fail, pick } from '../utils/crud.factory';
import { ResponseHandler } from '../utils/response.handler';
import sequelize from '../config/database';
import Attendance from '../models/attendance.model';
import LibraryBook from '../models/library.book.model';
import LibraryIssue from '../models/library.issue.model';
import TransportVehicle from '../models/transport.vehicle.model';
import TransportRoute from '../models/transport.route.model';
import TransportAssignment from '../models/transport.assignment.model';
import Exam from '../models/exam.model';
import ExamResult from '../models/exam.result.model';
import StoreItem from '../models/store.item.model';
import StoreTransaction from '../models/store.transaction.model';
import Visitor from '../models/visitor.model';
import Enquiry from '../models/enquiry.model';
import Subject from '../models/subject.model';
import TimetableEntry from '../models/timetable.entry.model';
import Student from '../models/student.model';
import Employee from '../models/employee.model';
import Class from '../models/class.model';
import Teacher from '../models/teacher.model';

const today = () => new Date().toISOString().slice(0, 10);
const ATTENDANCE_STATUS = ['Present', 'Absent', 'Late', 'Half Day', 'Leave'];

const personWhere = (d: any) => (d.Type === 'STUDENT' ? { StudentId: d.StudentId } : { EmployeeId: d.EmployeeId });

const validateAttendance = (d: any) => {
  if (!['STUDENT', 'STAFF'].includes(d.Type)) throw new HttpError(400, 'Type must be STUDENT or STAFF');
  if (!ATTENDANCE_STATUS.includes(d.Status)) throw new HttpError(400, `Status must be one of ${ATTENDANCE_STATUS.join(', ')}`);
  if (d.Type === 'STUDENT' && !d.StudentId) throw new HttpError(400, 'StudentId is required for STUDENT attendance');
  if (d.Type === 'STAFF' && !d.EmployeeId) throw new HttpError(400, 'EmployeeId is required for STAFF attendance');
};

// ---------- Attendance ----------
export const attendanceRoutes = Router();
attendanceRoutes.post('/bulk', async (req, res) => {
  try {
    const orgId = req.user.organizationId;
    const { type, date, records } = req.body;
    if (!Array.isArray(records) || !records.length) throw new HttpError(400, 'records must be a non-empty array');
    const saved = await sequelize.transaction(async (t) => {
      const out: any[] = [];
      for (const r of records) {
        const d: any = { ...pick(Attendance, r), Type: String(type || '').toUpperCase(), Date: date };
        validateAttendance(d);
        if (d.Type === 'STUDENT') await assertOwned(Student as any, d.StudentId, orgId, t);
        else await assertOwned(Employee as any, d.EmployeeId, orgId, t);
        const where = { OrganizationId: orgId, Type: d.Type, Date: d.Date, ...personWhere(d) };
        const existing = await Attendance.findOne({ where, transaction: t });
        if (existing) out.push(await existing.update({ Status: d.Status, Remark: d.Remark }, { transaction: t }));
        else out.push(await Attendance.create({ ...d, OrganizationId: orgId }, { transaction: t }));
      }
      return out;
    });
    ResponseHandler.success(req, res, 'Attendance saved successfully', 200, saved);
  } catch (e) {
    fail(req, res, e, 'Failed to save attendance');
  }
});
attendanceRoutes.use(
  '/',
  crudRouter({
    model: Attendance as any,
    label: 'Attendance',
    include: ['student', 'employee'],
    order: [['Date', 'DESC'], ['Id', 'DESC']],
    filters: ['Type', 'Date', 'Status', 'StudentId', 'EmployeeId'],
    refs: { StudentId: Student as any, EmployeeId: Employee as any },
    beforeCreate: async (d, orgId, t) => {
      validateAttendance(d);
      const dup = await Attendance.findOne({
        where: { OrganizationId: orgId, Type: d.Type, Date: d.Date, ...personWhere(d) },
        transaction: t,
      });
      if (dup) throw new HttpError(409, 'Attendance already marked for this person on this date');
    },
    lockUpdate: ['Type', 'StudentId', 'EmployeeId', 'Date'],
  }),
);

// ---------- Library ----------
export const libraryRoutes = Router();
const booksRouter = crudRouter({
  model: LibraryBook as any,
  label: 'Book',
  required: ['Title'],
  filters: ['Category'],
  beforeCreate: async (d) => {
    d.TotalCopies = Number(d.TotalCopies ?? 1);
    if (d.TotalCopies < 1) throw new HttpError(400, 'TotalCopies must be at least 1');
    d.AvailableCopies = d.TotalCopies;
  },
  lockUpdate: ['TotalCopies', 'AvailableCopies'],
});
const issuesRouter = crudRouter({
  model: LibraryIssue as any,
  label: 'Book issue',
  required: ['BookId', 'DueDate'],
  include: ['book', 'student', 'employee'],
  filters: ['Status', 'BookId', 'StudentId', 'EmployeeId'],
  refs: { StudentId: Student as any, EmployeeId: Employee as any },
  beforeCreate: async (d, orgId, t) => {
    if (!d.StudentId === !d.EmployeeId) throw new HttpError(400, 'Provide exactly one of StudentId or EmployeeId');
    const book: any = await assertOwned(LibraryBook as any, d.BookId, orgId, t);
    if (book.AvailableCopies < 1) throw new HttpError(409, 'No copies available');
    await book.update({ AvailableCopies: book.AvailableCopies - 1 }, { transaction: t });
    d.IssueDate = d.IssueDate || today();
    d.Status = 'Issued';
    d.Fine = 0;
    delete d.ReturnDate;
  },
  afterDelete: async (row, t) => {
    if (row.Status === 'Issued') await LibraryBook.increment('AvailableCopies', { by: 1, where: { Id: row.BookId }, transaction: t });
  },
  lockUpdate: ['BookId', 'StudentId', 'EmployeeId', 'Status', 'ReturnDate', 'Fine'],
});
libraryRoutes.use('/books', booksRouter);
libraryRoutes.patch('/issues/:id/return', async (req, res) => {
  try {
    const orgId = req.user.organizationId;
    const row = await sequelize.transaction(async (t) => {
      const issue: any = await LibraryIssue.findOne({ where: { Id: req.params.id, OrganizationId: orgId }, transaction: t });
      if (!issue) throw new HttpError(404, 'Book issue not found');
      if (issue.Status === 'Returned') throw new HttpError(409, 'Book already returned');
      const returnDate = req.body.returnDate || today();
      const lateDays = Math.max(0, Math.floor((Date.parse(returnDate) - Date.parse(issue.DueDate)) / 86400000));
      const fine = req.body.fine != null ? Number(req.body.fine) : lateDays * 1;
      await LibraryBook.increment('AvailableCopies', { by: 1, where: { Id: issue.BookId }, transaction: t });
      return await issue.update({ Status: 'Returned', ReturnDate: returnDate, Fine: fine }, { transaction: t });
    });
    ResponseHandler.success(req, res, 'Book returned successfully', 200, row);
  } catch (e) {
    fail(req, res, e, 'Failed to return book');
  }
});
libraryRoutes.use('/issues', issuesRouter);

// ---------- Transport ----------
export const transportRoutes = Router();
transportRoutes.use(
  '/vehicles',
  crudRouter({ model: TransportVehicle as any, label: 'Vehicle', required: ['VehicleNumber'] }),
);
transportRoutes.use(
  '/routes',
  crudRouter({
    model: TransportRoute as any,
    label: 'Route',
    required: ['RouteName'],
    include: ['vehicle'],
    refs: { VehicleId: TransportVehicle as any },
  }),
);
transportRoutes.use(
  '/assignments',
  crudRouter({
    model: TransportAssignment as any,
    label: 'Transport assignment',
    required: ['StudentId', 'RouteId'],
    include: ['student', { association: 'route', include: ['vehicle'] }],
    filters: ['StudentId', 'RouteId'],
    refs: { StudentId: Student as any, RouteId: TransportRoute as any },
    beforeCreate: async (d, orgId, t) => {
      const dup = await TransportAssignment.findOne({ where: { StudentId: d.StudentId, OrganizationId: orgId }, transaction: t });
      if (dup) throw new HttpError(409, 'Student already has a transport assignment');
    },
    lockUpdate: ['StudentId'],
  }),
);

// ---------- Exams ----------
const gradeFor = (pct: number) => (pct >= 90 ? 'A+' : pct >= 80 ? 'A' : pct >= 70 ? 'B' : pct >= 60 ? 'C' : pct >= 40 ? 'D' : 'F');

export const examRoutes = Router();
examRoutes.use(
  '/results',
  crudRouter({
    model: ExamResult as any,
    label: 'Exam result',
    required: ['ExamId', 'StudentId', 'Subject', 'MarksObtained'],
    include: ['exam', 'student'],
    filters: ['ExamId', 'StudentId', 'Subject'],
    refs: { ExamId: Exam as any, StudentId: Student as any },
    beforeCreate: async (d, orgId, t) => {
      d.MaxMarks = Number(d.MaxMarks ?? 100);
      d.MarksObtained = Number(d.MarksObtained);
      if (d.MarksObtained < 0 || d.MarksObtained > d.MaxMarks) throw new HttpError(400, 'MarksObtained must be between 0 and MaxMarks');
      d.Grade = d.Grade || gradeFor((d.MarksObtained / d.MaxMarks) * 100);
      const dup = await ExamResult.findOne({
        where: { ExamId: d.ExamId, StudentId: d.StudentId, Subject: d.Subject, OrganizationId: orgId },
        transaction: t,
      });
      if (dup) throw new HttpError(409, 'Result already recorded for this exam, student and subject');
    },
    lockUpdate: ['ExamId', 'StudentId', 'Subject'],
  }),
);
examRoutes.use(
  '/',
  crudRouter({
    model: Exam as any,
    label: 'Exam',
    required: ['Name'],
    include: ['class'],
    filters: ['ClassId'],
    refs: { ClassId: Class as any },
    afterDelete: async (row, t) => {
      await ExamResult.destroy({ where: { ExamId: row.Id }, transaction: t });
    },
  }),
);

// ---------- Store ----------
export const storeRoutes = Router();
const moveStock = async (itemId: number, orgId: number, delta: number, t: Transaction) => {
  const item: any = await assertOwned(StoreItem as any, itemId, orgId, t);
  const next = item.Quantity + delta;
  if (next < 0) throw new HttpError(409, `Insufficient stock (available ${item.Quantity})`);
  await item.update({ Quantity: next }, { transaction: t });
};
storeRoutes.use(
  '/transactions',
  crudRouter({
    model: StoreTransaction as any,
    label: 'Store transaction',
    required: ['ItemId', 'Type', 'Quantity'],
    include: ['item'],
    filters: ['ItemId', 'Type'],
    refs: { ItemId: StoreItem as any },
    beforeCreate: async (d, orgId, t) => {
      d.Quantity = Number(d.Quantity);
      if (!['IN', 'OUT'].includes(d.Type)) throw new HttpError(400, 'Type must be IN or OUT');
      if (!Number.isInteger(d.Quantity) || d.Quantity < 1) throw new HttpError(400, 'Quantity must be a positive integer');
      d.Date = d.Date || today();
      await moveStock(d.ItemId, orgId, d.Type === 'IN' ? d.Quantity : -d.Quantity, t);
    },
    afterDelete: async (row, t) => {
      await moveStock(row.ItemId, row.OrganizationId, row.Type === 'IN' ? -row.Quantity : row.Quantity, t);
    },
    lockUpdate: ['ItemId', 'Type', 'Quantity'],
  }),
);
storeRoutes.use(
  '/items',
  crudRouter({
    model: StoreItem as any,
    label: 'Store item',
    required: ['Name'],
    filters: ['Category'],
    beforeCreate: async (d) => {
      d.Quantity = Number(d.Quantity ?? 0);
      if (d.Quantity < 0) throw new HttpError(400, 'Quantity cannot be negative');
    },
    lockUpdate: ['Quantity'],
    afterDelete: async (row, t) => {
      await StoreTransaction.destroy({ where: { ItemId: row.Id }, transaction: t });
    },
  }),
);

// ---------- Front office ----------
export const frontOfficeRoutes = Router();
const visitorsRouter = crudRouter({
  model: Visitor as any,
  label: 'Visitor',
  required: ['VisitorName', 'Purpose'],
  beforeCreate: async (d) => {
    d.CheckIn = d.CheckIn || new Date();
  },
  order: [['CheckIn', 'DESC']],
});
frontOfficeRoutes.patch('/visitors/:id/checkout', async (req, res) => {
  try {
    const v: any = await Visitor.findOne({ where: { Id: req.params.id, OrganizationId: req.user.organizationId } });
    if (!v) throw new HttpError(404, 'Visitor not found');
    if (v.CheckOut) throw new HttpError(409, 'Visitor already checked out');
    await v.update({ CheckOut: new Date() });
    ResponseHandler.success(req, res, 'Visitor checked out successfully', 200, v);
  } catch (e) {
    fail(req, res, e, 'Failed to check out visitor');
  }
});
frontOfficeRoutes.use('/visitors', visitorsRouter);
frontOfficeRoutes.use(
  '/enquiries',
  crudRouter({
    model: Enquiry as any,
    label: 'Enquiry',
    required: ['Name'],
    filters: ['Status'],
    beforeCreate: async (d) => {
      d.Date = d.Date || today();
      if (d.Status && !['Active', 'Won', 'Lost'].includes(d.Status)) throw new HttpError(400, 'Status must be Active, Won or Lost');
    },
  }),
);

// ---------- Timetable ----------
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const timetableRoutes = Router();
timetableRoutes.use(
  '/subjects',
  crudRouter({ model: Subject as any, label: 'Subject', required: ['Name'] }),
);
timetableRoutes.use(
  '/',
  crudRouter({
    model: TimetableEntry as any,
    label: 'Timetable entry',
    required: ['ClassId', 'SubjectId', 'DayOfWeek', 'StartTime', 'EndTime'],
    include: ['class', 'subject', 'teacher'],
    filters: ['ClassId', 'TeacherId', 'DayOfWeek'],
    order: [['DayOfWeek', 'ASC'], ['StartTime', 'ASC']],
    refs: { ClassId: Class as any, SubjectId: Subject as any, TeacherId: Teacher as any },
    beforeCreate: async (d, orgId, t) => {
      if (!DAYS.includes(d.DayOfWeek)) throw new HttpError(400, `DayOfWeek must be one of ${DAYS.join(', ')}`);
      if (d.StartTime >= d.EndTime) throw new HttpError(400, 'StartTime must be before EndTime');
      const overlap = { DayOfWeek: d.DayOfWeek, OrganizationId: orgId, StartTime: { [Op.lt]: d.EndTime }, EndTime: { [Op.gt]: d.StartTime } };
      const clash = await TimetableEntry.findOne({ where: { ...overlap, ClassId: d.ClassId }, transaction: t });
      if (clash) throw new HttpError(409, 'Class already has a period in this time slot');
      if (d.TeacherId) {
        const busy = await TimetableEntry.findOne({ where: { ...overlap, TeacherId: d.TeacherId }, transaction: t });
        if (busy) throw new HttpError(409, 'Teacher is already assigned in this time slot');
      }
    },
  }),
);

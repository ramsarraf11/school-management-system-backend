import { Router, Request, Response, NextFunction } from 'express';
import Student from '../models/student.model';
import Teacher from '../models/teacher.model';
import Class from '../models/class.model';
import Attendance from '../models/attendance.model';
import Exam from '../models/exam.model';
import ExamResult from '../models/exam.result.model';
import TimetableEntry from '../models/timetable.entry.model';
import StudentFee from '../models/student.fee.model';
import FeePayment from '../models/fee.payment.model';
import FeeType from '../models/fee.type.model';
import Subject from '../models/subject.model';
import { ResponseHandler } from '../utils/response.handler';
import { issueStudentLogin, issueTeacherLogin } from '../services/login.provision';
import { Op } from 'sequelize';

const STUDENT_ROLE_ID = 4;
const ADMIN_ROLE_IDS = [1, 2];

/** Students may only call their own /students/me* endpoints. */
export const restrictStudents = (req: Request, res: Response, next: NextFunction): void => {
  if (req.user.roleId !== STUDENT_ROLE_ID) return next();
  if (req.originalUrl.split('?')[0].startsWith('/students/me')) return next();
  res.status(403).json({ message: 'Forbidden: students can only access their own data' });
};

const adminOnly = (req: Request, res: Response, next: NextFunction): void => {
  if (!ADMIN_ROLE_IDS.includes(req.user.roleId)) {
    res.status(403).json({ message: 'Forbidden: administrator access required' });
    return;
  }
  next();
};

const wrap =
  (fn: (req: Request, res: Response) => Promise<void>) =>
  async (req: Request, res: Response): Promise<void> => {
    try {
      await fn(req, res);
    } catch (error) {
      console.error('[me route]', error);
      ResponseHandler.failure(req, res, 'An error occurred', 500, error instanceof Error ? error : undefined);
    }
  };

const ownStudent = async (req: Request, res: Response): Promise<Student | null> => {
  const id = req.user.studentId;
  const student = id ? await Student.findOne({ where: { Id: id, OrganizationId: req.user.organizationId } }) : null;
  if (!student) ResponseHandler.failure(req, res, 'This login is not linked to a student record', 404);
  return student;
};

const ownTeacher = async (req: Request, res: Response): Promise<Teacher | null> => {
  const id = req.user.teacherId;
  const teacher = id ? await Teacher.findOne({ where: { Id: id, OrganizationId: req.user.organizationId } }) : null;
  if (!teacher) ResponseHandler.failure(req, res, 'This login is not linked to a teacher record', 404);
  return teacher;
};

const org = (req: Request) => req.user.organizationId;

export const studentSelfRoutes = Router();

studentSelfRoutes.get('/me', wrap(async (req, res) => {
  const student = await ownStudent(req, res);
  if (!student) return;
  const klass = student.ClassId ? await Class.findByPk(student.ClassId) : null;
  ResponseHandler.success(req, res, 'Student profile retrieved', 200, { ...student.toJSON(), classDetails: klass });
}));

studentSelfRoutes.get('/me/attendance', wrap(async (req, res) => {
  const student = await ownStudent(req, res);
  if (!student) return;
  const rows = await Attendance.findAll({
    where: { OrganizationId: org(req), Type: 'STUDENT', StudentId: student.Id },
    order: [['Date', 'DESC']],
  });
  ResponseHandler.success(req, res, 'Attendance retrieved', 200, rows);
}));

studentSelfRoutes.get('/me/exams', wrap(async (req, res) => {
  const student = await ownStudent(req, res);
  if (!student) return;
  const classFilter = student.ClassId ? [{ ClassId: student.ClassId }, { ClassId: null }] : [{ ClassId: null }];
  const rows = await Exam.findAll({
    where: { OrganizationId: org(req), [Op.or]: classFilter },
    include: [{ model: Class, as: 'class' }],
    order: [['StartDate', 'ASC']],
  });
  ResponseHandler.success(req, res, 'Exams retrieved', 200, rows);
}));

studentSelfRoutes.get('/me/results', wrap(async (req, res) => {
  const student = await ownStudent(req, res);
  if (!student) return;
  const results = await ExamResult.findAll({ where: { OrganizationId: org(req), StudentId: student.Id } });
  const exams = await Exam.findAll({ where: { Id: results.map((r) => r.ExamId), OrganizationId: org(req) } });
  const names = new Map(exams.map((e) => [e.Id, e.Name]));
  ResponseHandler.success(req, res, 'Results retrieved', 200, results.map((r) => ({ ...r.toJSON(), examName: names.get(r.ExamId) ?? null })));
}));

studentSelfRoutes.get('/me/timetable', wrap(async (req, res) => {
  const student = await ownStudent(req, res);
  if (!student) return;
  const rows = student.ClassId
    ? await TimetableEntry.findAll({
        where: { OrganizationId: org(req), ClassId: student.ClassId },
        include: [{ model: Subject, as: 'subject' }, { model: Teacher, as: 'teacher' }],
        order: [['StartTime', 'ASC']],
      })
    : [];
  ResponseHandler.success(req, res, 'Timetable retrieved', 200, rows);
}));

studentSelfRoutes.get('/me/fees', wrap(async (req, res) => {
  const student = await ownStudent(req, res);
  if (!student) return;
  const assignments = await StudentFee.findAll({ where: { StudentId: student.Id }, include: [{ model: FeeType, as: 'feeType' }] });
  const payments = await FeePayment.findAll({ where: { StudentId: student.Id } });
  ResponseHandler.success(req, res, 'Fees retrieved', 200, { assignments, payments });
}));

studentSelfRoutes.post('/:id/credentials', adminOnly, wrap(async (req, res) => {
  const student = await Student.findOne({ where: { Id: req.params.id, OrganizationId: org(req) } });
  if (!student) return void ResponseHandler.failure(req, res, 'Student not found', 404);
  const credentials = await issueStudentLogin(student as any, { username: req.body?.username, password: req.body?.password });
  ResponseHandler.success(req, res, 'Student login issued', 200, credentials);
}));

export const teacherSelfRoutes = Router();

teacherSelfRoutes.get('/me', wrap(async (req, res) => {
  const teacher = await ownTeacher(req, res);
  if (teacher) ResponseHandler.success(req, res, 'Teacher profile retrieved', 200, teacher);
}));

teacherSelfRoutes.get('/me/timetable', wrap(async (req, res) => {
  const teacher = await ownTeacher(req, res);
  if (!teacher) return;
  const rows = await TimetableEntry.findAll({
    where: { OrganizationId: org(req), TeacherId: teacher.Id },
    include: [{ model: Subject, as: 'subject' }, { model: Class, as: 'class' }],
    order: [['StartTime', 'ASC']],
  });
  ResponseHandler.success(req, res, 'Timetable retrieved', 200, rows);
}));

// A teacher's classes are derived from the timetable periods assigned to them.
teacherSelfRoutes.get('/me/classes', wrap(async (req, res) => {
  const teacher = await ownTeacher(req, res);
  if (!teacher) return;
  const entries = await TimetableEntry.findAll({ where: { OrganizationId: org(req), TeacherId: teacher.Id } });
  const classIds = [...new Set(entries.map((e) => e.ClassId))];
  const classes = classIds.length ? await Class.findAll({ where: { Id: classIds, OrganizationId: org(req) } }) : [];
  const students = classIds.length
    ? await Student.findAll({ where: { ClassId: classIds, OrganizationId: org(req) }, attributes: ['ClassId'] })
    : [];
  ResponseHandler.success(req, res, 'Classes retrieved', 200, classes.map((c) => ({
    ...c.toJSON(),
    periodsPerWeek: entries.filter((e) => e.ClassId === c.Id).length,
    studentCount: students.filter((s) => s.ClassId === c.Id).length,
  })));
}));

teacherSelfRoutes.post('/:id/credentials', adminOnly, wrap(async (req, res) => {
  const teacher = await Teacher.findOne({ where: { Id: Number(req.params.id), OrganizationId: org(req) } });
  if (!teacher) return void ResponseHandler.failure(req, res, 'Teacher not found', 404);
  const credentials = await issueTeacherLogin(teacher as any, { password: req.body?.password });
  ResponseHandler.success(req, res, 'Teacher login issued', 200, credentials);
}));

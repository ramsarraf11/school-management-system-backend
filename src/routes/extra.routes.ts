import { Router } from 'express';
import { Op } from 'sequelize';
import { crudRouter, HttpError, assertOwned, fail } from '../utils/crud.factory';
import { ResponseHandler } from '../utils/response.handler';
import sequelize from '../config/database';
import Holiday from '../models/holiday.model';
import ExamType from '../models/exam.type.model';
import ExamGrade from '../models/exam.grade.model';
import ObservationType from '../models/observation.type.model';
import Observation from '../models/observation.model';
import Assessment from '../models/assessment.model';
import ExpenseHead from '../models/expense.head.model';
import Expense from '../models/expense.model';
import IncomeHead from '../models/income.head.model';
import Income from '../models/income.model';
import Homework from '../models/homework.model';
import HomeworkSubmission from '../models/homework.submission.model';
import Notice from '../models/notice.model';
import SmsLog from '../models/sms.log.model';
import Complaint from '../models/complaint.model';
import PhoneLog from '../models/phone.log.model';
import PostalRecord from '../models/postal.record.model';
import TransportDriver from '../models/transport.driver.model';
import TransportStoppage from '../models/transport.stoppage.model';
import TransportSchedule from '../models/transport.schedule.model';
import TransportRoute from '../models/transport.route.model';
import StoreVendor from '../models/store.vendor.model';
import StoreUnit from '../models/store.unit.model';
import StoreSubCategory from '../models/store.sub.category.model';
import ClassSubject from '../models/class.subject.model';
import StudentSubject from '../models/student.subject.model';
import StudentCategory from '../models/student.category.model';
import Class from '../models/class.model';
import Subject from '../models/subject.model';
import Teacher from '../models/teacher.model';
import Student from '../models/student.model';

const today = () => new Date().toISOString().slice(0, 10);
const oneOf = (field: string, d: any, allowed: string[]) => {
  if (d[field] != null && !allowed.includes(d[field])) throw new HttpError(400, `${field} must be one of ${allowed.join(', ')}`);
};
const positive = (field: string, d: any) => {
  d[field] = Number(d[field]);
  if (!Number.isFinite(d[field]) || d[field] <= 0) throw new HttpError(400, `${field} must be greater than 0`);
};
const nameIsUnique = (model: any, label: string) => async (d: any, orgId: number, t: any) => {
  const dup = await model.findOne({ where: { OrganizationId: orgId, Name: d.Name }, transaction: t });
  if (dup) throw new HttpError(409, `${label} "${d.Name}" already exists`);
};

// ---------- Academics ----------
export const academicsRoutes = Router();
academicsRoutes.use(
  '/holidays',
  crudRouter({
    model: Holiday as any,
    label: 'Holiday',
    required: ['Title', 'StartDate'],
    order: [['StartDate', 'ASC']],
    beforeCreate: async (d) => {
      if (d.EndDate && d.EndDate < d.StartDate) throw new HttpError(400, 'EndDate cannot be before StartDate');
    },
  }),
);
academicsRoutes.use(
  '/class-subjects',
  crudRouter({
    model: ClassSubject as any,
    label: 'Class subject',
    required: ['ClassId', 'SubjectId'],
    include: ['class', 'subject', 'teacher'],
    filters: ['ClassId', 'SubjectId', 'TeacherId'],
    refs: { ClassId: Class as any, SubjectId: Subject as any, TeacherId: Teacher as any },
    beforeCreate: async (d, orgId, t) => {
      const dup = await ClassSubject.findOne({ where: { ClassId: d.ClassId, SubjectId: d.SubjectId, OrganizationId: orgId }, transaction: t });
      if (dup) throw new HttpError(409, 'Subject already assigned to this class');
    },
    lockUpdate: ['ClassId', 'SubjectId'],
  }),
);
academicsRoutes.use(
  '/student-subjects',
  crudRouter({
    model: StudentSubject as any,
    label: 'Student subject',
    required: ['StudentId', 'SubjectId'],
    include: ['student', 'subject'],
    filters: ['StudentId', 'SubjectId'],
    refs: { StudentId: Student as any, SubjectId: Subject as any },
    beforeCreate: async (d, orgId, t) => {
      const dup = await StudentSubject.findOne({ where: { StudentId: d.StudentId, SubjectId: d.SubjectId, OrganizationId: orgId }, transaction: t });
      if (dup) throw new HttpError(409, 'Subject already assigned to this student');
    },
    lockUpdate: ['StudentId', 'SubjectId'],
  }),
);
academicsRoutes.use(
  '/student-categories',
  crudRouter({ model: StudentCategory as any, label: 'Student category', required: ['Name'], beforeCreate: nameIsUnique(StudentCategory, 'Category') }),
);
academicsRoutes.post('/promote', async (req, res) => {
  try {
    const orgId = req.user.organizationId;
    const { fromClassId, toClassId, studentIds } = req.body;
    if (!fromClassId || !toClassId) throw new HttpError(400, 'fromClassId and toClassId are required');
    if (String(fromClassId) === String(toClassId)) throw new HttpError(400, 'Target class must differ from the current class');
    if (studentIds != null && !Array.isArray(studentIds)) throw new HttpError(400, 'studentIds must be an array');
    const promoted = await sequelize.transaction(async (t) => {
      await assertOwned(Class as any, fromClassId, orgId, t);
      await assertOwned(Class as any, toClassId, orgId, t);
      const where: any = { ClassId: fromClassId, OrganizationId: orgId };
      if (studentIds?.length) where.Id = { [Op.in]: studentIds };
      const [count] = await Student.update({ ClassId: toClassId } as any, { where, transaction: t });
      return count;
    });
    ResponseHandler.success(req, res, `${promoted} student(s) promoted`, 200, { promoted });
  } catch (e) {
    fail(req, res, e, 'Failed to promote students');
  }
});

// ---------- Exam setup ----------
export const examSetupRoutes = Router();
examSetupRoutes.use('/types', crudRouter({ model: ExamType as any, label: 'Exam type', required: ['Name'], beforeCreate: nameIsUnique(ExamType, 'Exam type') }));
examSetupRoutes.use(
  '/grades',
  crudRouter({
    model: ExamGrade as any,
    label: 'Exam grade',
    required: ['Grade', 'MinPercent', 'MaxPercent'],
    order: [['MinPercent', 'DESC']],
    beforeCreate: async (d, orgId, t) => {
      d.MinPercent = Number(d.MinPercent);
      d.MaxPercent = Number(d.MaxPercent);
      if (d.MinPercent < 0 || d.MaxPercent > 100 || d.MinPercent > d.MaxPercent) throw new HttpError(400, 'Percent range must satisfy 0 <= Min <= Max <= 100');
      const clash = await ExamGrade.findOne({
        where: { OrganizationId: orgId, MinPercent: { [Op.lte]: d.MaxPercent }, MaxPercent: { [Op.gte]: d.MinPercent } },
        transaction: t,
      });
      if (clash) throw new HttpError(409, 'Percent range overlaps an existing grade');
    },
  }),
);
examSetupRoutes.use('/observation-types', crudRouter({ model: ObservationType as any, label: 'Observation type', required: ['Name'], beforeCreate: nameIsUnique(ObservationType, 'Observation type') }));
examSetupRoutes.use(
  '/observations',
  crudRouter({
    model: Observation as any,
    label: 'Observation',
    required: ['StudentId', 'ObservationTypeId'],
    include: ['student', 'observationType'],
    filters: ['StudentId', 'ObservationTypeId'],
    order: [['Date', 'DESC']],
    refs: { StudentId: Student as any, ObservationTypeId: ObservationType as any },
    beforeCreate: async (d) => {
      d.Date = d.Date || today();
    },
  }),
);
examSetupRoutes.use(
  '/assessments',
  crudRouter({
    model: Assessment as any,
    label: 'Assessment',
    required: ['Name'],
    include: ['class', 'subject', 'examType'],
    filters: ['ClassId', 'SubjectId', 'ExamTypeId'],
    refs: { ClassId: Class as any, SubjectId: Subject as any, ExamTypeId: ExamType as any },
    beforeCreate: async (d) => {
      if (d.MaxMarks != null) positive('MaxMarks', d);
    },
  }),
);

// ---------- Accounts ----------
export const accountsRoutes = Router();
const ledger = (model: any, headModel: any, label: string) =>
  crudRouter({
    model,
    label,
    required: ['HeadId', 'Name', 'Amount'],
    include: ['head'],
    filters: ['HeadId', 'Date'],
    order: [['Date', 'DESC'], ['Id', 'DESC']],
    refs: { HeadId: headModel },
    beforeCreate: async (d) => {
      positive('Amount', d);
      d.Date = d.Date || today();
    },
    lockUpdate: ['HeadId'],
  });
accountsRoutes.use(
  '/expense-heads',
  crudRouter({
    model: ExpenseHead as any,
    label: 'Expense head',
    required: ['Name'],
    beforeCreate: nameIsUnique(ExpenseHead, 'Expense head'),
    afterDelete: async (row, t) => {
      if (await Expense.count({ where: { HeadId: row.Id }, transaction: t })) throw new HttpError(409, 'Expense head has expenses and cannot be deleted');
    },
  }),
);
accountsRoutes.use('/expenses', ledger(Expense, ExpenseHead, 'Expense'));
accountsRoutes.use(
  '/income-heads',
  crudRouter({
    model: IncomeHead as any,
    label: 'Income head',
    required: ['Name'],
    beforeCreate: nameIsUnique(IncomeHead, 'Income head'),
    afterDelete: async (row, t) => {
      if (await Income.count({ where: { HeadId: row.Id }, transaction: t })) throw new HttpError(409, 'Income head has incomes and cannot be deleted');
    },
  }),
);
accountsRoutes.use('/incomes', ledger(Income, IncomeHead, 'Income'));

// ---------- Homework ----------
export const homeworkRoutes = Router();
homeworkRoutes.use(
  '/submissions',
  crudRouter({
    model: HomeworkSubmission as any,
    label: 'Homework submission',
    required: ['HomeworkId', 'StudentId'],
    include: ['student', 'homework'],
    filters: ['HomeworkId', 'StudentId', 'Status'],
    refs: { HomeworkId: Homework as any, StudentId: Student as any },
    beforeCreate: async (d, orgId, t) => {
      oneOf('Status', d, ['Submitted', 'Evaluated']);
      d.SubmittedOn = d.SubmittedOn || today();
      const dup = await HomeworkSubmission.findOne({ where: { HomeworkId: d.HomeworkId, StudentId: d.StudentId, OrganizationId: orgId }, transaction: t });
      if (dup) throw new HttpError(409, 'Submission already recorded for this student');
    },
    lockUpdate: ['HomeworkId', 'StudentId'],
  }),
);
homeworkRoutes.use(
  '/',
  crudRouter({
    model: Homework as any,
    label: 'Homework',
    required: ['ClassId', 'SubjectId', 'Title', 'SubmissionDate'],
    include: ['class', 'subject'],
    filters: ['ClassId', 'SubjectId'],
    order: [['HomeworkDate', 'DESC'], ['Id', 'DESC']],
    refs: { ClassId: Class as any, SubjectId: Subject as any },
    beforeCreate: async (d) => {
      d.HomeworkDate = d.HomeworkDate || today();
      if (d.SubmissionDate < d.HomeworkDate) throw new HttpError(400, 'SubmissionDate cannot be before HomeworkDate');
    },
    afterDelete: async (row, t) => {
      await HomeworkSubmission.destroy({ where: { HomeworkId: row.Id }, transaction: t });
    },
  }),
);

// ---------- Communicate ----------
export const communicateRoutes = Router();
communicateRoutes.use(
  '/notices',
  crudRouter({
    model: Notice as any,
    label: 'Notice',
    required: ['Title', 'Message'],
    filters: ['Audience'],
    order: [['PublishDate', 'DESC'], ['Id', 'DESC']],
    beforeCreate: async (d) => {
      oneOf('Audience', d, ['All', 'Students', 'Teachers', 'Staff']);
      d.PublishDate = d.PublishDate || today();
    },
  }),
);
communicateRoutes.use(
  '/sms',
  crudRouter({
    model: SmsLog as any,
    label: 'SMS',
    required: ['Audience', 'Message'],
    order: [['CreatedAt', 'DESC']],
    beforeCreate: async (d, orgId, t) => {
      oneOf('Audience', d, ['Students', 'Teachers', 'Staff', 'Custom']);
      if (String(d.Message).length > 500) throw new HttpError(400, 'Message must be at most 500 characters');
      const counts: Record<string, () => Promise<number>> = {
        Students: () => Student.count({ where: { OrganizationId: orgId }, transaction: t }),
        Teachers: () => Teacher.count({ where: { OrganizationId: orgId }, transaction: t }),
        Staff: async () => 0,
        Custom: async () => Number(d.RecipientCount || 0),
      };
      d.RecipientCount = await counts[d.Audience]();
      d.Status = 'Queued';
    },
    lockUpdate: ['Audience', 'RecipientCount', 'Message', 'Status'],
  }),
);

// ---------- Front office registers ----------
export const frontOfficeExtraRoutes = Router();
frontOfficeExtraRoutes.use(
  '/complaints',
  crudRouter({
    model: Complaint as any,
    label: 'Complaint',
    required: ['ComplainBy'],
    filters: ['Status'],
    order: [['Date', 'DESC'], ['Id', 'DESC']],
    beforeCreate: async (d) => {
      oneOf('Status', d, ['Open', 'In Progress', 'Resolved']);
      d.Date = d.Date || today();
    },
  }),
);
frontOfficeExtraRoutes.use(
  '/phone-logs',
  crudRouter({
    model: PhoneLog as any,
    label: 'Phone log',
    required: ['Name'],
    filters: ['Type'],
    order: [['Date', 'DESC'], ['Id', 'DESC']],
    beforeCreate: async (d) => {
      oneOf('Type', d, ['Incoming', 'Outgoing']);
      d.Date = d.Date || today();
    },
  }),
);
frontOfficeExtraRoutes.use(
  '/postal',
  crudRouter({
    model: PostalRecord as any,
    label: 'Postal record',
    required: ['Type'],
    filters: ['Type'],
    order: [['Date', 'DESC'], ['Id', 'DESC']],
    beforeCreate: async (d) => {
      oneOf('Type', d, ['DISPATCH', 'RECEIVE']);
      d.Date = d.Date || today();
    },
    lockUpdate: ['Type'],
  }),
);

// ---------- Transport extras ----------
export const transportExtraRoutes = Router();
transportExtraRoutes.use('/drivers', crudRouter({ model: TransportDriver as any, label: 'Driver', required: ['Name'] }));
transportExtraRoutes.use(
  '/stoppages',
  crudRouter({
    model: TransportStoppage as any,
    label: 'Stoppage',
    required: ['RouteId', 'Name'],
    include: ['route'],
    filters: ['RouteId'],
    order: [['RouteId', 'ASC'], ['StopOrder', 'ASC']],
    refs: { RouteId: TransportRoute as any },
  }),
);
transportExtraRoutes.use(
  '/schedules',
  crudRouter({
    model: TransportSchedule as any,
    label: 'Route schedule',
    required: ['RouteId', 'Trip', 'DepartureTime'],
    include: ['route'],
    filters: ['RouteId', 'Trip'],
    order: [['DepartureTime', 'ASC']],
    refs: { RouteId: TransportRoute as any },
    beforeCreate: async (d) => {
      oneOf('Trip', d, ['Morning', 'Afternoon', 'Evening']);
      if (d.ArrivalTime && d.ArrivalTime <= d.DepartureTime) throw new HttpError(400, 'ArrivalTime must be after DepartureTime');
    },
  }),
);

// ---------- Store extras ----------
export const storeExtraRoutes = Router();
storeExtraRoutes.use('/vendors', crudRouter({ model: StoreVendor as any, label: 'Vendor', required: ['Name'], beforeCreate: nameIsUnique(StoreVendor, 'Vendor') }));
storeExtraRoutes.use('/units', crudRouter({ model: StoreUnit as any, label: 'Unit', required: ['Name'], beforeCreate: nameIsUnique(StoreUnit, 'Unit') }));
storeExtraRoutes.use('/sub-categories', crudRouter({ model: StoreSubCategory as any, label: 'Sub category', required: ['Name'], filters: ['Category'] }));

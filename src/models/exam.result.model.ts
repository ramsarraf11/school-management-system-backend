import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Organization from './organization.model';
import Student from './student.model';
import Exam from './exam.model';

@Table({ tableName: 'exam_results', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class ExamResult extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @ForeignKey(() => Exam)
  @Column({ type: DataType.INTEGER, allowNull: false })
  ExamId!: number;

  @ForeignKey(() => Student)
  @Column({ type: DataType.STRING, allowNull: false })
  StudentId!: string;

  @Column({ type: DataType.STRING(100), allowNull: false })
  Subject!: string;

  @Column({ type: DataType.FLOAT, allowNull: false })
  MarksObtained!: number;

  @Column({ type: DataType.FLOAT, allowNull: false, defaultValue: 100 })
  MaxMarks!: number;

  @Column({ type: DataType.STRING(5), allowNull: true })
  Grade?: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;

  @BelongsTo(() => Exam)
  exam!: Exam;

  @BelongsTo(() => Student)
  student!: Student;
}

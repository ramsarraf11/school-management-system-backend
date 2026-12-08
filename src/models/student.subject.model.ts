import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Organization from './organization.model';
import Student from './student.model';
import Subject from './subject.model';

@Table({ tableName: 'student_subjects', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class StudentSubject extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @ForeignKey(() => Student)
  @Column({ type: DataType.STRING, allowNull: false })
  StudentId!: string;

  @ForeignKey(() => Subject)
  @Column({ type: DataType.INTEGER, allowNull: false })
  SubjectId!: number;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;

  @BelongsTo(() => Student)
  student!: Student;

  @BelongsTo(() => Subject)
  subject!: Subject;
}

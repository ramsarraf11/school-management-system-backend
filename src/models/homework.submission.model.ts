import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Organization from './organization.model';
import Student from './student.model';
import Homework from './homework.model';

@Table({ tableName: 'homework_submissions', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class HomeworkSubmission extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @ForeignKey(() => Homework)
  @Column({ type: DataType.INTEGER, allowNull: false })
  HomeworkId!: number;

  @ForeignKey(() => Student)
  @Column({ type: DataType.STRING, allowNull: false })
  StudentId!: string;

  @Column({ type: DataType.DATEONLY, allowNull: true })
  SubmittedOn?: string;

  @Column({ type: DataType.STRING(20), allowNull: false, defaultValue: 'Submitted' })
  Status!: 'Submitted' | 'Evaluated';

  @Column({ type: DataType.FLOAT, allowNull: true })
  Marks?: number;

  @Column({ type: DataType.STRING(255), allowNull: true })
  Remark?: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;

  @BelongsTo(() => Homework)
  homework!: Homework;

  @BelongsTo(() => Student)
  student!: Student;
}

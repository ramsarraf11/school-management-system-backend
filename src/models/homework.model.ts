import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Organization from './organization.model';
import Class from './class.model';
import Subject from './subject.model';

@Table({ tableName: 'homeworks', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class Homework extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @ForeignKey(() => Class)
  @Column({ type: DataType.INTEGER, allowNull: false })
  ClassId!: number;

  @ForeignKey(() => Subject)
  @Column({ type: DataType.INTEGER, allowNull: false })
  SubjectId!: number;

  @Column({ type: DataType.STRING(200), allowNull: false })
  Title!: string;

  @Column({ type: DataType.TEXT, allowNull: true })
  Description?: string;

  @Column({ type: DataType.DATEONLY, allowNull: false })
  HomeworkDate!: string;

  @Column({ type: DataType.DATEONLY, allowNull: false })
  SubmissionDate!: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;

  @BelongsTo(() => Class)
  class!: Class;

  @BelongsTo(() => Subject)
  subject!: Subject;
}

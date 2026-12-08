import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Organization from './organization.model';
import Class from './class.model';
import Subject from './subject.model';
import ExamType from './exam.type.model';

@Table({ tableName: 'assessments', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class Assessment extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING(150), allowNull: false })
  Name!: string;

  @ForeignKey(() => Class)
  @Column({ type: DataType.INTEGER, allowNull: true })
  ClassId?: number;

  @ForeignKey(() => Subject)
  @Column({ type: DataType.INTEGER, allowNull: true })
  SubjectId?: number;

  @ForeignKey(() => ExamType)
  @Column({ type: DataType.INTEGER, allowNull: true })
  ExamTypeId?: number;

  @Column({ type: DataType.FLOAT, allowNull: false, defaultValue: 100 })
  MaxMarks!: number;

  @Column({ type: DataType.DATEONLY, allowNull: true })
  Date?: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;

  @BelongsTo(() => Class)
  class!: Class;

  @BelongsTo(() => Subject)
  subject!: Subject;

  @BelongsTo(() => ExamType)
  examType!: ExamType;
}

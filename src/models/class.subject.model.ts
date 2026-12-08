import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Organization from './organization.model';
import Class from './class.model';
import Subject from './subject.model';
import Teacher from './teacher.model';

@Table({ tableName: 'class_subjects', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class ClassSubject extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @ForeignKey(() => Class)
  @Column({ type: DataType.INTEGER, allowNull: false })
  ClassId!: number;

  @ForeignKey(() => Subject)
  @Column({ type: DataType.INTEGER, allowNull: false })
  SubjectId!: number;

  @ForeignKey(() => Teacher)
  @Column({ type: DataType.INTEGER, allowNull: true })
  TeacherId?: number;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;

  @BelongsTo(() => Class)
  class!: Class;

  @BelongsTo(() => Subject)
  subject!: Subject;

  @BelongsTo(() => Teacher)
  teacher!: Teacher;
}

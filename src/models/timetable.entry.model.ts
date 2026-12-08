import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Organization from './organization.model';
import Class from './class.model';
import Subject from './subject.model';
import Teacher from './teacher.model';

@Table({ tableName: 'timetable_entries', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class TimetableEntry extends Model {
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

  @Column({ type: DataType.STRING(10), allowNull: false })
  DayOfWeek!: string;

  @Column({ type: DataType.TIME, allowNull: false })
  StartTime!: string;

  @Column({ type: DataType.TIME, allowNull: false })
  EndTime!: string;

  @Column({ type: DataType.STRING(50), allowNull: true })
  Room?: string;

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

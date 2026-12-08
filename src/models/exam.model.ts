import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Organization from './organization.model';
import Class from './class.model';

@Table({ tableName: 'exams', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class Exam extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING(150), allowNull: false })
  Name!: string;

  @Column({ type: DataType.STRING(255), allowNull: true })
  Description?: string;

  @Column({ type: DataType.DATEONLY, allowNull: true })
  StartDate?: string;

  @Column({ type: DataType.DATEONLY, allowNull: true })
  EndDate?: string;

  @ForeignKey(() => Class)
  @Column({ type: DataType.INTEGER, allowNull: true })
  ClassId?: number;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;

  @BelongsTo(() => Class)
  class!: Class;
}

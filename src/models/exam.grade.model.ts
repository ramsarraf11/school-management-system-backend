import { Table, Model, Column, DataType, ForeignKey } from 'sequelize-typescript';
import Organization from './organization.model';

@Table({ tableName: 'exam_grades', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class ExamGrade extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING(10), allowNull: false })
  Grade!: string;

  @Column({ type: DataType.FLOAT, allowNull: false })
  MinPercent!: number;

  @Column({ type: DataType.FLOAT, allowNull: false })
  MaxPercent!: number;

  @Column({ type: DataType.FLOAT, allowNull: true })
  GradePoint?: number;

  @Column({ type: DataType.STRING(255), allowNull: true })
  Remark?: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;
}

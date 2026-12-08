import { Table, Model, Column, DataType, ForeignKey } from 'sequelize-typescript';
import Organization from './organization.model';

@Table({ tableName: 'subjects', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class Subject extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING(100), allowNull: false })
  Name!: string;

  @Column({ type: DataType.STRING(30), allowNull: true })
  Code?: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;
}

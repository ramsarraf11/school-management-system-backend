import { Table, Model, Column, DataType, ForeignKey } from 'sequelize-typescript';
import Organization from './organization.model';

@Table({ tableName: 'enquiries', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class Enquiry extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING(150), allowNull: false })
  Name!: string;

  @Column({ type: DataType.STRING(20), allowNull: true })
  Phone?: string;

  @Column({ type: DataType.STRING(150), allowNull: true })
  Email?: string;

  @Column({ type: DataType.STRING(100), allowNull: true })
  Source?: string;

  @Column({ type: DataType.STRING(255), allowNull: true })
  Note?: string;

  @Column({ type: DataType.DATEONLY, allowNull: false })
  Date!: string;

  @Column({ type: DataType.STRING(20), allowNull: false, defaultValue: 'Active' })
  Status!: 'Active' | 'Won' | 'Lost';

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;
}

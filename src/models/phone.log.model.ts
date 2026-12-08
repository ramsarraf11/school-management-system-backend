import { Table, Model, Column, DataType, ForeignKey } from 'sequelize-typescript';
import Organization from './organization.model';

@Table({ tableName: 'phone_logs', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class PhoneLog extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING(150), allowNull: false })
  Name!: string;

  @Column({ type: DataType.STRING(20), allowNull: true })
  Phone?: string;

  @Column({ type: DataType.DATEONLY, allowNull: false })
  Date!: string;

  @Column({ type: DataType.STRING(20), allowNull: false, defaultValue: 'Incoming' })
  Type!: 'Incoming' | 'Outgoing';

  @Column({ type: DataType.STRING(30), allowNull: true })
  Duration?: string;

  @Column({ type: DataType.TEXT, allowNull: true })
  Description?: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;
}

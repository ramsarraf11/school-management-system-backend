import { Table, Model, Column, DataType, ForeignKey } from 'sequelize-typescript';
import Organization from './organization.model';

// No SMS gateway is wired up, so messages are recorded as Queued.
@Table({ tableName: 'sms_logs', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class SmsLog extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING(20), allowNull: false })
  Audience!: 'Students' | 'Teachers' | 'Staff' | 'Custom';

  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 0 })
  RecipientCount!: number;

  @Column({ type: DataType.TEXT, allowNull: false })
  Message!: string;

  @Column({ type: DataType.STRING(20), allowNull: false, defaultValue: 'Queued' })
  Status!: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;
}

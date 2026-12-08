import { Table, Model, Column, DataType, ForeignKey } from 'sequelize-typescript';
import Organization from './organization.model';

@Table({ tableName: 'complaints', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class Complaint extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING(150), allowNull: false })
  ComplainBy!: string;

  @Column({ type: DataType.STRING(150), allowNull: true })
  Against?: string;

  @Column({ type: DataType.DATEONLY, allowNull: false })
  Date!: string;

  @Column({ type: DataType.STRING(20), allowNull: false, defaultValue: 'Open' })
  Status!: 'Open' | 'In Progress' | 'Resolved';

  @Column({ type: DataType.TEXT, allowNull: true })
  Description?: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;
}

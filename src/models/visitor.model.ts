import { Table, Model, Column, DataType, ForeignKey } from 'sequelize-typescript';
import Organization from './organization.model';

@Table({ tableName: 'visitors', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class Visitor extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING(150), allowNull: false })
  VisitorName!: string;

  @Column({ type: DataType.STRING(20), allowNull: true })
  Phone?: string;

  @Column({ type: DataType.STRING(255), allowNull: false })
  Purpose!: string;

  @Column({ type: DataType.STRING(150), allowNull: true })
  WhomToMeet?: string;

  @Column({ type: DataType.DATE, allowNull: false })
  CheckIn!: Date;

  @Column({ type: DataType.DATE, allowNull: true })
  CheckOut?: Date;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;
}

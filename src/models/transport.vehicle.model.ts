import { Table, Model, Column, DataType, ForeignKey } from 'sequelize-typescript';
import Organization from './organization.model';

@Table({ tableName: 'transport_vehicles', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class TransportVehicle extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING(30), allowNull: false })
  VehicleNumber!: string;

  @Column({ type: DataType.STRING(50), allowNull: true })
  VehicleType?: string;

  @Column({ type: DataType.INTEGER, allowNull: true })
  Capacity?: number;

  @Column({ type: DataType.STRING(100), allowNull: true })
  DriverName?: string;

  @Column({ type: DataType.STRING(20), allowNull: true })
  DriverPhone?: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;
}

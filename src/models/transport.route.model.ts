import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Organization from './organization.model';
import TransportVehicle from './transport.vehicle.model';

@Table({ tableName: 'transport_routes', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class TransportRoute extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING(100), allowNull: false })
  RouteName!: string;

  @Column({ type: DataType.STRING(150), allowNull: true })
  StartPoint?: string;

  @Column({ type: DataType.STRING(150), allowNull: true })
  EndPoint?: string;

  @Column({ type: DataType.FLOAT, allowNull: false, defaultValue: 0 })
  Fare!: number;

  @ForeignKey(() => TransportVehicle)
  @Column({ type: DataType.INTEGER, allowNull: true })
  VehicleId?: number;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;

  @BelongsTo(() => TransportVehicle)
  vehicle!: TransportVehicle;
}

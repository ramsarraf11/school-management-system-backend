import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Organization from './organization.model';
import TransportRoute from './transport.route.model';

@Table({ tableName: 'transport_stoppages', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class TransportStoppage extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @ForeignKey(() => TransportRoute)
  @Column({ type: DataType.INTEGER, allowNull: false })
  RouteId!: number;

  @Column({ type: DataType.STRING(150), allowNull: false })
  Name!: string;

  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 1 })
  StopOrder!: number;

  @Column({ type: DataType.TIME, allowNull: true })
  PickupTime?: string;

  @Column({ type: DataType.FLOAT, allowNull: false, defaultValue: 0 })
  Fare!: number;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;

  @BelongsTo(() => TransportRoute)
  route!: TransportRoute;
}

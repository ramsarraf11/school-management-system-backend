import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Organization from './organization.model';
import TransportRoute from './transport.route.model';

@Table({ tableName: 'transport_schedules', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class TransportSchedule extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @ForeignKey(() => TransportRoute)
  @Column({ type: DataType.INTEGER, allowNull: false })
  RouteId!: number;

  @Column({ type: DataType.STRING(20), allowNull: false })
  Trip!: 'Morning' | 'Afternoon' | 'Evening';

  @Column({ type: DataType.TIME, allowNull: false })
  DepartureTime!: string;

  @Column({ type: DataType.TIME, allowNull: true })
  ArrivalTime?: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;

  @BelongsTo(() => TransportRoute)
  route!: TransportRoute;
}

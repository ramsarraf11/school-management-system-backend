import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Organization from './organization.model';
import Student from './student.model';
import TransportRoute from './transport.route.model';

@Table({ tableName: 'transport_assignments', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class TransportAssignment extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @ForeignKey(() => Student)
  @Column({ type: DataType.STRING, allowNull: false })
  StudentId!: string;

  @ForeignKey(() => TransportRoute)
  @Column({ type: DataType.INTEGER, allowNull: false })
  RouteId!: number;

  @Column({ type: DataType.STRING(150), allowNull: true })
  PickupPoint?: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;

  @BelongsTo(() => Student)
  student!: Student;

  @BelongsTo(() => TransportRoute)
  route!: TransportRoute;
}

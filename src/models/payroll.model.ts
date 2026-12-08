import { Table, Column, Model, ForeignKey, DataType, BelongsTo } from 'sequelize-typescript';
import Employee from './employee.model';

@Table({
  tableName: 'payrolls',
  timestamps: true,
  createdAt: 'CreatedAt',
  updatedAt: 'UpdatedAt',
})
export default class Payroll extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @ForeignKey(() => Employee)
  @Column({ type: DataType.INTEGER, allowNull: false })
  EmployeeId!: number;

  @BelongsTo(() => Employee)
  employee!: Employee;

  @Column({ type: DataType.STRING, allowNull: false })
  Month!: string;

  @Column({ type: DataType.FLOAT, allowNull: false })
  BasicSalary!: number;

  @Column({ type: DataType.FLOAT, allowNull: false })
  GrossSalary!: number;

  @Column({ type: DataType.FLOAT, allowNull: false })
  NetSalary!: number;

  @Column({ type: DataType.FLOAT, allowNull: false })
  TotalDeduction!: number;

  @Column({ type: DataType.INTEGER, allowNull: false })
  WorkingDays!: number;

  @Column({ type: DataType.INTEGER, allowNull: false })
  AbsentDays!: number;

  @Column({ type: DataType.INTEGER, allowNull: false })
  HalfDays!: number;

  @Column({ type: DataType.FLOAT, allowNull: false })
  PayableAmount!: number;

  @Column({ type: DataType.ENUM('DUE', 'PAID'), defaultValue: 'DUE' })
  Status!: 'DUE' | 'PAID';

  @Column({ type: DataType.STRING, allowNull: true })
  PaymentMode?: string;

  @Column({ type: DataType.STRING, allowNull: true })
  Note?: string;

  @Column({ type: DataType.STRING, allowNull: true })
  ReceiptFileUrl?: string;
}

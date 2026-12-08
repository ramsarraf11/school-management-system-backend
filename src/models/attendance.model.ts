import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Organization from './organization.model';
import Student from './student.model';
import Employee from './employee.model';

@Table({ tableName: 'attendances', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class Attendance extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING(10), allowNull: false })
  Type!: 'STUDENT' | 'STAFF';

  @Column({ type: DataType.DATEONLY, allowNull: false })
  Date!: string;

  @Column({ type: DataType.STRING(20), allowNull: false })
  Status!: 'Present' | 'Absent' | 'Late' | 'Half Day' | 'Leave';

  @Column({ type: DataType.STRING(255), allowNull: true })
  Remark?: string;

  @ForeignKey(() => Student)
  @Column({ type: DataType.STRING, allowNull: true })
  StudentId?: string;

  @ForeignKey(() => Employee)
  @Column({ type: DataType.INTEGER, allowNull: true })
  EmployeeId?: number;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;

  @BelongsTo(() => Student)
  student!: Student;

  @BelongsTo(() => Employee)
  employee!: Employee;
}

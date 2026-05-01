import {
  Table,
  Model,
  Column,
  DataType,
  HasMany,
  CreatedAt,
  UpdatedAt,
} from 'sequelize-typescript';
import User from './user.model';
import Department from './department.model';
import Class from './class.model';
import Role from './role.model';
import Employee from './employee.model';
import Student from './student.model';
import Teacher from './teacher.model';
import Shift from './shift.model';
import FeeType from './fee.type.model';
import Leave from './leave.model';
import Payroll from './payroll.model';
import FeePayment from './fee.payment.model';
import StudentFee from './student.fee.model';

@Table({
  tableName: 'organizations',
  timestamps: true,
})
export default class Organization extends Model {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id!: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  orgName!: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  ownerName!: string;

  @Column(DataType.STRING)
  address?: string;

  @Column(DataType.STRING)
  phone?: string;

  @Column({
    type: DataType.STRING,
    unique: true,
  })
  email?: string;

  @Column(DataType.STRING)
  pinCode?: string;

  @Column(DataType.STRING)
  panNo?: string;

  @Column(DataType.STRING)
  taxNo?: string;

  @Column(DataType.DATE)
  financialYearStart?: Date;

  @Column(DataType.DATE)
  financialYearEnd?: Date;

  @Column(DataType.STRING)
  country?: string;

  @Column(DataType.STRING)
  state?: string;

  @Column(DataType.STRING)
  bankName?: string;

  @Column(DataType.STRING)
  accountNumber?: string;

  @Column(DataType.STRING)
  branchName?: string;

  @Column(DataType.STRING)
  ifscCode?: string;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  enableGST!: boolean;

  @HasMany(() => User)
  users!: User[];

  @HasMany(() => Department)
  departments!: Department[];

  @HasMany(() => Class)
  classes!: Class[];

  @HasMany(() => Role)
  roles!: Role[];

  @HasMany(() => Employee)
  employees!: Employee[];

  @HasMany(() => Student)
  students!: Student[];

  @HasMany(() => Teacher)
  teachers!: Teacher[];

  @HasMany(() => Shift)
  shifts!: Shift[];

  @HasMany(() => FeeType)
  feeTypes!: FeeType[];

  @HasMany(() => Leave)
  leaves!: Leave[];

  @HasMany(() => Payroll)
  payrolls!: Payroll[];

  @HasMany(() => FeePayment)
  feePayments!: FeePayment[];

  @HasMany(() => StudentFee)
  studentFees!: StudentFee[];

  @CreatedAt
  createdAt?: Date;

  @UpdatedAt
  updatedAt?: Date;
}

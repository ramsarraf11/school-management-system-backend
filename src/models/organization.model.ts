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
import Designation from './designation.model';
import Employee from './employee.model';
import Student from './student.model';
import Teacher from './teacher.model';

@Table({
  tableName: 'organizations',
  timestamps: true,
    createdAt: 'CreatedAt',
    updatedAt: 'UpdatedAt',
})
export default class Organization extends Model {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  Id!: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  OrgName!: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  OwnerName!: string;

  @Column(DataType.STRING)
  Address?: string;

  @Column(DataType.STRING)
  Phone?: string;

  @Column({
    type: DataType.STRING,
    unique: true,
  })
  Email?: string;

  @Column(DataType.STRING)
  PinCode?: string;

  @Column(DataType.STRING)
  PanNo?: string;

  @Column(DataType.STRING)
  TaxNo?: string;

  @Column(DataType.DATE)
  FinancialYearStart?: Date;

  @Column(DataType.DATE)
  FinancialYearEnd?: Date;

  @Column(DataType.STRING)
  Country?: string;

  @Column(DataType.STRING)
  State?: string;

  @Column(DataType.STRING)
  BankName?: string;

  @Column(DataType.STRING)
  AccountNumber?: string;

  @Column(DataType.STRING)
  BranchName?: string;

  @Column(DataType.STRING)
  IfscCode?: string;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  EnableGST!: boolean;

  @HasMany(() => User)
  users!: User[];

  @HasMany(() => Department)
  departments!: Department[];

  @HasMany(() => Class)
  classes!: Class[];

  @HasMany(() => Designation)
  designations!: Designation[];

  @HasMany(() => Employee)
  employees!: Employee[];

  @HasMany(() => Student)
  students!: Student[];

  @HasMany(() => Teacher)
  teachers!: Teacher[];

  @CreatedAt
  CreatedAt?: Date;

  @UpdatedAt
  UpdatedAt?: Date;
}

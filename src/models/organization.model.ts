import {
  Table,
  Model,
  Column,
  DataType,
  HasMany,
  CreatedAt,
  UpdatedAt,
} from "sequelize-typescript";
import User from "./user.model";
import Department from "./department.model";
import Employee from "./employee.model";
import Designation from "./designation.model";

@Table({
  tableName: "organizations",
  timestamps: true,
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
    defaultValue: "sample organization",
  })
  OrganizationName!: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
    defaultValue: "Unknown",
  })
  Address!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    defaultValue: "Unknown",
  })
  City!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    defaultValue: "Unknown",
  })
  State!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    defaultValue: "India",
  })
  Country!: string;

  @Column({
    type: DataType.STRING(10),
    allowNull: false,
    defaultValue: "000000",
  })
  Pincode!: string;

   @Column({
    type: DataType.STRING,
    unique: true,
    allowNull: false,
  })
  Phone!: string;

  @Column({
    type: DataType.STRING,
    unique: true,
    allowNull: false,
  })
  Email!: string;

  @Column({ 
    type: DataType.STRING,
    defaultValue: "currently unavailable",
  })
  Website?: string;

  @Column({ 
    type: DataType.STRING,
    defaultValue: "currently unavailable",
  })
  LogoUrl?: string;

  @Column({
    type: DataType.STRING(10),
    defaultValue: "0000",
  })
  EstablishedYear?: string;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: true,
  })
  IsActive!: boolean;

  @HasMany(() => User)
  Users!: User[];

  @HasMany(() => Department)
  Departments!: Department[];

  @HasMany(() => Designation)
  Designations!: Designation[];

  @HasMany(() => Employee)
  Employees!: Employee[];

  @CreatedAt
  CreatedAt?: Date;

  @UpdatedAt
  UpdatedAt?: Date;
}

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
    field: "Id",
  })
  id!: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    defaultValue: "sample organization",
    field: "OrganizationName",
  })
  organizationName!: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
    defaultValue: "Unknown",
    field: "Address",
  })
  address!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    defaultValue: "Unknown",
    field: "City",
  })
  city!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    defaultValue: "Unknown",
    field: "State",
  })
  state!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    defaultValue: "India",
    field: "Country",
  })
  country!: string;

  @Column({
    type: DataType.STRING(10),
    allowNull: false,
    defaultValue: "000000",
    field: "Pincode",
  })
  pincode!: string;

  @Column({
    type: DataType.STRING,
    unique: true,
    allowNull: false,
    field: "Phone",
  })
  phone!: string;

  @Column({
    type: DataType.STRING,
    unique: true,
    allowNull: false,
    field: "Email",
  })
  email!: string;

  @Column({
    type: DataType.STRING,
    defaultValue: "currently unavailable",
    field: "Website",
  })
  website?: string;

  @Column({
    type: DataType.STRING,
    defaultValue: "currently unavailable",
    field: "LogoUrl",
  })
  logoUrl?: string;

  @Column({
    type: DataType.STRING(10),
    defaultValue: "0000",
    field: "EstablishedYear",
  })
  establishedYear?: string;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: true,
    field: "IsActive",
  })
  isActive!: boolean;

  @HasMany(() => User)
  users!: User[];

  @HasMany(() => Department)
  departments!: Department[];

  @HasMany(() => Designation)
  designations!: Designation[];

  @HasMany(() => Employee)
  employees!: Employee[];

  @CreatedAt
  @Column({ field: "CreatedAt" })
  createdAt?: Date;

  @UpdatedAt
  @Column({ field: "UpdatedAt" })
  updatedAt?: Date;
}

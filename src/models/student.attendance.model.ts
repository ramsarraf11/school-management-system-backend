import {
  Table,
  Model,
  Column,
  DataType,
  ForeignKey,
  BelongsTo,
  CreatedAt,
  UpdatedAt,
  PrimaryKey,
  AutoIncrement,
  AllowNull,
  Index,
} from "sequelize-typescript";

import Student from "./student.model";
import Organization from "./organization.model";
import { allow } from "joi";
import { ENUM } from "sequelize";

/**
 * Composite unique index prevents duplicate attendance rows for same student+date+organization.
 */
@Table({
  tableName: "student_attendance",
  timestamps: true,
})
export default class StudentAttenance extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column({ type: DataType.INTEGER })
  id: number;

  @ForeignKey(() => Student)
  @AllowNull(false)
  @Index({ name: "unique_attendance_per_day", unique: true })
  @Column({ type: DataType.INTEGER })
  studentId!: number;

  @ForeignKey(() => Organization)
  @AllowNull(false)
  @Index({ name: "unique_attendance_per_day", unique: true })
  @Column({ type: DataType.INTEGER })
  organizationId!: number;

  @Column({ type: DataType.STRING, allowNull: false })
  className!: string;

  @Column({ type: DataType.STRING, allowNull: false })
  section!: string;

  //snapshot fields useful for search/reporting
  @Column({ type: DataType.STRING, allowNull: false })
  admissionNumber?: string;

  @Column({ type: DataType.STRING, allowNull: false })
  ecNumber?: string;

  @Column({ type: DataType.STRING, allowNull: false })
  rollNumber?: string;

  @Column({ type: DataType.STRING, allowNull: false })
  firstName?: string;

  @Column({ type: DataType.STRING, allowNull: false })
  lastName?: string;

  @AllowNull(false)
  @Column({ type: DataType.DATEONLY })
  @Index({ name: "unique_attendance_per_day", unique: true })
  date!: string; // YYYY-MM-DD format

  @AllowNull(false)
  @Column({ type: ENUM("present", "absent") })
  attendanceStatus!: "present" | "absent";

  @Column({ type: DataType.TIME, allowNull: true })
  inTime?: string;

  @Column({ type: DataType.TIME, allowNull: true })
  outTime?: string;

  @Column({ type: DataType.TEXT, allowNull: true })
  remarks?: string;

  @BelongsTo(() => Student)
  student: Student;

  @CreatedAt
  createdAt?: Date;

  @UpdatedAt
  updatedAt?: Date;
}

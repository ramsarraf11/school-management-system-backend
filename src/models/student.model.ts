import {
  Table,
  Model,
  Column,
  DataType,
  ForeignKey,
  BelongsTo,
} from "sequelize-typescript";
import Organization from "./organization.model";
import Class from "./class.model";

@Table({
  tableName: "students",
  timestamps: true,
})
export default class Student extends Model {
  @Column({ type: DataType.STRING })
  ecNumber: string;

  @Column({ type: DataType.STRING, unique: true })
  admissionNumber: string;

  @Column({ type: DataType.STRING })
  udiseNumber: string;

  @Column({ type: DataType.STRING })
  aadharNumber: string;

  @Column({ type: DataType.STRING })
  panNumber: string;

  @Column({ type: DataType.STRING })
  firstName: string;

  @Column({ type: DataType.STRING })
  lastName: string;

  @Column({ type: DataType.DATEONLY })
  dateOfBirth: Date;

  @Column({ type: DataType.STRING })
  email: string;

  @Column({ type: DataType.STRING })
  mobileNumber: string;

  @Column({ type: DataType.STRING })
  class: string;

  // new relation with Class model
  @ForeignKey(() => Class)
  @Column({ type: DataType.INTEGER })
  classId: number;

  @BelongsTo(() => Class)
  classModel: Class;

  @Column({ type: DataType.STRING, allowNull: true })
  section?: string;

  // snapshot of class fee at admission time
  @Column({ type: DataType.FLOAT })
  classFee: number;

  @Column({ type: DataType.STRING, unique: true })
  rollNumber: string;

  @Column({ type: DataType.STRING })
  gender: string;

  @Column({ type: DataType.STRING })
  religion: string;

  @Column({ type: DataType.STRING })
  bloodGroup: string;

  @Column({ type: DataType.DATEONLY })
  admissionDate: Date;

  @Column({ type: DataType.STRING })
  addressLastAttendedSchool: string;

  @Column({ type: DataType.STRING })
  nameLastAttendedSchool: string;

  @Column({ type: DataType.STRING })
  classLastAttended: string;

  @Column({ type: DataType.STRING })
  lastSchoolAffiliated: string;

  @Column({ type: DataType.STRING })
  transferCertificateNo: string;

  @Column({ type: DataType.DATEONLY })
  transferCertificateIssueDate: Date;

  @Column({ type: DataType.STRING })
  height: string;

  @Column({ type: DataType.STRING })
  weight: string;

  @Column({ type: DataType.BOOLEAN })
  isSingleGirlChild: boolean;

  @Column({ type: DataType.BOOLEAN })
  isDivyang: boolean;

  @Column({ type: DataType.BOOLEAN })
  belongsToEWS: boolean;

  @Column({ type: DataType.STRING })
  guardianName: string;

  @Column({ type: DataType.STRING })
  guardianPhone: string;

  @Column({ type: DataType.STRING })
  guardianEmail: string;

  @Column({ type: DataType.STRING })
  guardianOccupation: string;

  @Column({ type: DataType.STRING })
  guardianEducation: string;

  @Column({ type: DataType.STRING })
  annualIncome: string;

  @Column({ type: DataType.STRING })
  address: string;

  @Column({ type: DataType.STRING })
  loginUsername: string;

  @Column({ type: DataType.STRING })
  loginPassword: string;

  @Column({ type: DataType.STRING })
  profilePhotoUrl: string;

  @Column({ type: DataType.STRING })
  signatureUrl: string;

  @Column({ type: DataType.STRING })
  uploadFilesUrl: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER })
  organizationId: number;
}

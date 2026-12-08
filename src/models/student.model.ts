import {
  Table,
  Model,
  Column,
  DataType,
  ForeignKey,
  BelongsTo,
  HasMany,
  DefaultScope,
} from "sequelize-typescript";
import Organization from "./organization.model";
import Class from "./class.model";
import FeePayment from "./fee.payment.model";
import StudentFee from "./student.fee.model";

@DefaultScope(() => ({ attributes: { exclude: ['LoginPassword'] } }))
@Table({
  tableName: "students",
  timestamps: true,
  createdAt: 'CreatedAt',
  updatedAt: 'UpdatedAt',
})
export default class Student extends Model {
  @Column({ type: DataType.STRING, primaryKey: true, allowNull: false })
  Id!: string;

  @Column({ type: DataType.STRING, unique: true })
  AdmissionNumber: string;

  @Column({ type: DataType.STRING })
  AadharNumber: string;

  @Column({ type: DataType.STRING })
  FirstName: string;

  @Column({ type: DataType.STRING })
  MiddleName: string;

  @Column({ type: DataType.STRING })
  LastName: string;

  @Column({ type: DataType.DATEONLY })
  DateOfBirth: Date;

  @Column({ type: DataType.STRING })
  Email: string;

  @Column({ type: DataType.STRING })
  MobileNumber: string;

  @Column({ type: DataType.STRING })
  Class: string;

  // new relation with Class model
  @ForeignKey(() => Class)
  @Column({ type: DataType.INTEGER, allowNull: true })
  ClassId: number | null;

  @BelongsTo(() => Class)
  classModel: Class;

  @Column({ type: DataType.STRING, allowNull: true })
  Section?: string;

  // snapshot of class fee at admission time
  @Column({ type: DataType.FLOAT })
  ClassFee: number;

  @Column({ type: DataType.STRING, unique: true })
  RollNumber: string;

  @Column({ type: DataType.STRING })
  Gender: string;

  @Column({ type: DataType.STRING })
  Religion: string;

  @Column({ type: DataType.STRING })
  BloodGroup: string;

  @Column({ type: DataType.DATEONLY })
  AdmissionDate: Date;

  @Column({ type: DataType.STRING })
  AddressLastAttendedSchool: string;

  @Column({ type: DataType.STRING })
  NameLastAttendedSchool: string;

  @Column({ type: DataType.STRING })
  ClassLastAttended: string;

  @Column({ type: DataType.STRING })
  LastSchoolAffiliated: string;

  @Column({ type: DataType.STRING })
  TransferCertificateNo: string;

  @Column({ type: DataType.DATEONLY })
  TransferCertificateIssueDate: Date;

  @Column({ type: DataType.STRING })
  Height: string;

  @Column({ type: DataType.STRING })
  Weight: string;

  @Column({ type: DataType.BOOLEAN })
  IsSingleGirlChild: boolean;

  @Column({ type: DataType.BOOLEAN })
  IsDivyang: boolean;

  @Column({ type: DataType.BOOLEAN })
  BelongsToEWS: boolean;

  @Column({ type: DataType.STRING })
  ParentName: string;

  @Column({ type: DataType.STRING })
  ParentPhone: string;

  @Column({ type: DataType.STRING })
  ParentEmail: string;

  @Column({ type: DataType.STRING })
  ParentOccupation: string;

  @Column({ type: DataType.STRING })
  ParentEducation: string;

  @Column({ type: DataType.STRING })
  AnnualIncome: string;

  @Column({ type: DataType.STRING })
  Address: string;

  @Column({ type: DataType.STRING })
  LoginUsername: string;

  @Column({ type: DataType.STRING })
  LoginPassword: string;

  @Column({ type: DataType.STRING })
  ProfilePhotoUrl: string;

  @Column({ type: DataType.STRING })
  SignatureUrl: string;

  @Column({ type: DataType.STRING })
  UploadFilesUrl: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER })
  OrganizationId: number;

  @BelongsTo(() => Organization)
  organization: Organization;

  @HasMany(() => FeePayment)
  feePayments: FeePayment[];

  @HasMany(() => StudentFee)
  fees: StudentFee[];
}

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
import Guardian from "./guardian.model";

@Table({
  tableName: "students",
  timestamps: true,
})
export default class Student extends Model {
  @Column({ type: DataType.STRING, unique: true })
  admissionNumber!: string;

  @Column({ type: DataType.STRING, allowNull: true })
  udiseNumber?: string;

  @Column({ type: DataType.STRING })
  aadharNumber: string;

  @Column({ type: DataType.STRING })
  firstName!: string;

  @Column({ type: DataType.STRING })
  lastName!: string;

  @Column({ type: DataType.DATEONLY })
  dateOfBirth!: Date;

  @Column({ type: DataType.STRING, allowNull: true })
  email?: string;

  @Column({ type: DataType.STRING })
  mobileNumber!: string;

  // new relation with Class model
  @ForeignKey(() => Class)
  @Column({ 
    type: DataType.INTEGER, 
    allowNull: false,
    onDelete: 'CASCADE', })
  classId!: number;

  @BelongsTo(() => Class)
  classModel: Class;

  @Column({ type: DataType.STRING, allowNull: true })
  section?: string;

  // snapshot of class fee at admission time
  @Column({ type: DataType.FLOAT })
  classFee!: number;

  @Column({ type: DataType.STRING, unique: true })
  rollNumber!: string;

  @Column({ type: DataType.STRING })
  gender!: string;

  @Column({ type: DataType.STRING, allowNull: true })
  religion?: string;

  @Column({ type: DataType.STRING, allowNull: true })
  bloodGroup?: string;

  @Column({ type: DataType.DATEONLY })
  admissionDate!: Date;

  @Column({ type: DataType.STRING, allowNull: true })
  nameLastAttendedSchool?: string;

  @Column({ type: DataType.STRING, allowNull: true })
  classLastAttended?: string;

  @Column({ type: DataType.STRING, allowNull: true })
  transferCertificateNo?: string;

  @Column({ type: DataType.DATEONLY, allowNull: true })
  transferCertificateIssueDate?: Date;

  @Column({ type: DataType.STRING, allowNull: true })
  height?: string;

  @Column({ type: DataType.STRING, allowNull: true })
  weight?: string;

  @Column({ type: DataType.BOOLEAN, allowNull: true })
  isSingleGirlChild?: boolean;

  @Column({ type: DataType.BOOLEAN, allowNull: true })
  isDivyang?: boolean;

  @Column({ type: DataType.STRING, allowNull: true })
  casteCategory?: string;

  @ForeignKey(() => Guardian)
  @Column({ type: DataType.INTEGER, allowNull: true })
  guardianId?: number;

  @BelongsTo(() => Guardian)
  guardian?: Guardian;

  @Column({ type: DataType.STRING })
  address: string;

  @Column({ type: DataType.STRING })
  loginUsername: string;

  @Column({ type: DataType.STRING })
  loginPassword: string;

  @Column({ type: DataType.STRING, allowNull: true })
  profilePhotoUrl?: string;

  @Column({ type: DataType.STRING, allowNull: true })
  signatureUrl?: string;

  @Column({ type: DataType.STRING, allowNull: true })
  uploadFilesUrl?: string;

  @ForeignKey(() => Organization)
  @Column({ 
    type: DataType.INTEGER,
    allowNull: false,
    onDelete: 'CASCADE', })
  organizationId: number;

  @BelongsTo(() => Organization)
  organization!: Organization;
}

import {
  Table, Model, Column, ForeignKey, BelongsTo, DataType
} from 'sequelize-typescript';
import Student from './student.model';
import FeeType from './fee.type.model';
import Organization from './organization.model';

@Table({ tableName: 'fee_payments', timestamps: true })
export default class FeePayment extends Model {
  @ForeignKey(() => Student)
  @Column({ type: DataType.INTEGER })
  studentId!: number;

  @ForeignKey(() => FeeType)
  @Column({ type: DataType.INTEGER })
  feeTypeId!: number;

  @Column({ type: DataType.FLOAT })
  paidAmount!: number;

  @Column({ type: DataType.DATE })
  paidOn!: Date;

  @Column({ type: DataType.STRING }) // Optional receipt number
  receiptNumber?: string;

  @BelongsTo(() => Student)
  student!: Student;

  @BelongsTo(() => FeeType)
  feeType!: FeeType;

  @ForeignKey(() => Organization)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  organizationId!: number;

  @BelongsTo(() => Organization)
  organization!: Organization;
}

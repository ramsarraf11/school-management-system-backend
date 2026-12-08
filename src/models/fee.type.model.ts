import { Table, Model, Column, DataType, HasMany } from 'sequelize-typescript';
import FeePayment from './fee.payment.model';
import StudentFee from './student.fee.model';

@Table({
  tableName: 'fee_types',
  timestamps: true,
  createdAt: 'CreatedAt',
  updatedAt: 'UpdatedAt',
})
export default class FeeType extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING, allowNull: false })
  Name!: string; // e.g., Tuition, Transport, Exam

  @Column({ type: DataType.STRING })
  Description?: string;

  @Column({ type: DataType.FLOAT, allowNull: false })
  Amount!: number;

  @Column({ type: DataType.ENUM('monthly', 'term', 'annual', 'one-time'), allowNull: false })
  Frequency!: 'monthly' | 'term' | 'annual' | 'one-time';

  @HasMany(() => FeePayment)
  payments!: FeePayment[];

  @HasMany(() => StudentFee)
  studentFees!: StudentFee[];
}

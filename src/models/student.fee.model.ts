import {
  Table, Model, Column, ForeignKey, BelongsTo, DataType
} from 'sequelize-typescript';
import FeeType from './fee.type.model';
import Student from './student.model';
import Organization from './organization.model';

@Table({ tableName: 'student_fees', timestamps: true })
export default class StudentFee extends Model {
  @ForeignKey(() => Student)
  @Column({ type: DataType.INTEGER })
  studentId!: number;

  @ForeignKey(() => FeeType)
  @Column({ type: DataType.INTEGER })
  feeTypeId!: number;

  @Column({ type: DataType.FLOAT })
  customAmount?: number; // If overridden from default amount

  @Column({ type: DataType.STRING }) // e.g., "2025-2026", "Term 1"
  session!: string;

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

import {
    Table, Model, Column, ForeignKey, BelongsTo, DataType
  } from 'sequelize-typescript';
  import FeeType from './fee.type.model';
  import Student from './student.model';
  
  @Table({
    tableName: 'student_fees',
    timestamps: true,
    createdAt: 'CreatedAt',
    updatedAt: 'UpdatedAt',
  })
  export default class StudentFee extends Model {
    @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
    Id!: number;

    @ForeignKey(() => Student)
    @Column({ type: DataType.STRING, allowNull: false })
    StudentId!: string;
  
    @ForeignKey(() => FeeType)
    @Column({ type: DataType.INTEGER })
    FeeTypeId!: number;
  
    @Column({ type: DataType.FLOAT })
    CustomAmount?: number; // If overridden from default amount
  
    @Column({ type: DataType.STRING }) // e.g., "2025-2026", "Term 1"
    Session!: string;
  
    @BelongsTo(() => Student)
    student!: Student;
  
    @BelongsTo(() => FeeType)
    feeType!: FeeType;
  }
  
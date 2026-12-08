import {
    Table, Model, Column, ForeignKey, BelongsTo, DataType
  } from 'sequelize-typescript';
  import Student from './student.model';
  import FeeType from './fee.type.model';
  
  @Table({
    tableName: 'fee_payments',
    timestamps: true,
    createdAt: 'CreatedAt',
    updatedAt: 'UpdatedAt',
  })
  export default class FeePayment extends Model {
    @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
    Id!: number;

    @ForeignKey(() => Student)
    @Column({ type: DataType.STRING, allowNull: false })
    StudentId!: string;
  
    @ForeignKey(() => FeeType)
    @Column({ type: DataType.INTEGER })
    FeeTypeId!: number;
  
    @Column({ type: DataType.FLOAT })
    PaidAmount!: number;
  
    @Column({ type: DataType.DATE })
    PaidOn!: Date;
  
    @Column({ type: DataType.STRING }) // Optional receipt number
    ReceiptNumber?: string;
  
    @BelongsTo(() => Student)
    student!: Student;
  
    @BelongsTo(() => FeeType)
    feeType!: FeeType;
  }
  
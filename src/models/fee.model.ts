import {
    Table,
    Model,
    Column,
    DataType,
    ForeignKey,
    BelongsTo,
    CreatedAt,
    UpdatedAt,
  } from 'sequelize-typescript';
  import Student from './student.model';
  import Organization from './organization.model';
  
  @Table({
    tableName: 'fees',
    timestamps: true,
  })
  export default class Fee extends Model {
    @Column({
      type: DataType.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    })
    id!: number;
  
    @ForeignKey(() => Student)
    @Column({
      type: DataType.INTEGER,
      allowNull: false,
    })
    studentId!: number;
  
    @BelongsTo(() => Student)
    student!: Student;
  
    @ForeignKey(() => Organization)
    @Column({
      type: DataType.INTEGER,
      allowNull: false,
    })
    organizationId!: number;
  
    @BelongsTo(() => Organization)
    organization!: Organization;
  
    @Column({
      type: DataType.FLOAT,
      allowNull: false,
    })
    totalFee!: number;
  
    @Column({
      type: DataType.FLOAT,
      allowNull: false,
    })
    paidFee!: number;
  
    @Column({
      type: DataType.FLOAT,
      allowNull: false,
    })
    balanceFee!: number;
  
    @Column({
      type: DataType.DATEONLY,
      allowNull: false,
    })
    dueDate!: Date;
  
    @Column({
      type: DataType.ENUM('Monthly', 'Half-Yearly', 'Yearly'),
      allowNull: false,
    })
    paymentFrequency!: 'Monthly' | 'Half-Yearly' | 'Yearly'; // Payment frequency
  
    @Column({
      type: DataType.STRING,
      allowNull: true,
    })
    description?: string;
  
    @CreatedAt
    createdAt?: Date;
  
    @UpdatedAt
    updatedAt?: Date;
  }
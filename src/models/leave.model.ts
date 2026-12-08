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
  import Employee from './employee.model';
  
  @Table({
    tableName: 'leaves',
    timestamps: true,
    createdAt: 'CreatedAt',
    updatedAt: 'UpdatedAt',
  })
  export default class Leave extends Model {
    @Column({
      type: DataType.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    })
    Id!: number;
  
    @Column({
      type: DataType.STRING(50),
      allowNull: false,
    })
    LeaveType!: string; // e.g., Sick Leave, Casual Leave, etc.
  
    @Column({
      type: DataType.DATE,
      allowNull: false,
    })
    StartDate!: Date;
  
    @Column({
      type: DataType.DATE,
      allowNull: false,
    })
    EndDate!: Date;
  
    @Column({
      type: DataType.STRING(255),
      allowNull: true,
    })
    Reason?: string;
  
    @ForeignKey(() => Employee)
    @Column({
      type: DataType.INTEGER,
      allowNull: false,
    })
    EmployeeId!: number;

    @Column({
      type: DataType.STRING(20),
      allowNull: false,
      defaultValue: 'Pending',
    })
    Status!: string; // Pending | Approved | Rejected
  
    @BelongsTo(() => Employee)
    employee!: Employee;
  
    @CreatedAt
    CreatedAt?: Date;
  
    @UpdatedAt
    UpdatedAt?: Date;
  }
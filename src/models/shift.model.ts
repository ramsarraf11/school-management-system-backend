import {
    Table,
    Model,
    Column,
    DataType,
    HasMany,
    CreatedAt,
    UpdatedAt,
  } from 'sequelize-typescript';
  import Employee from './employee.model';
  
  @Table({
    tableName: 'shifts',
    timestamps: true,
    createdAt: 'CreatedAt',
    updatedAt: 'UpdatedAt',
  })
  export default class Shift extends Model {
    @Column({
      type: DataType.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    })
    Id!: number;
  
    @Column({
      type: DataType.STRING(100),
      allowNull: false,
      unique: true,
    })
    ShiftName!: string; // e.g., Morning Shift, Night Shift, etc.
  
    @Column({
      type: DataType.TIME,
      allowNull: false,
    })
    StartTime!: string; // e.g., "09:00:00"
  
    @Column({
      type: DataType.TIME,
      allowNull: false,
    })
    EndTime!: string; // e.g., "17:00:00"
  
    @Column({
      type: DataType.STRING(255),
      allowNull: true,
    })
    Description?: string;
  
    @HasMany(() => Employee)
    employees!: Employee[];
  
    @CreatedAt
    CreatedAt?: Date;
  
    @UpdatedAt
    UpdatedAt?: Date;
  }
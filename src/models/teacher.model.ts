import {
    Table,
    Model,
    Column,
    DataType,
    ForeignKey,
    CreatedAt,
    UpdatedAt,
  } from 'sequelize-typescript';
  import Organization from './organization.model';
  
  @Table({
    tableName: 'teachers',
    timestamps: true,
  })
  export default class Teacher extends Model {
    @Column({
      type: DataType.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    })
    id!: number;
  
    @Column({
      type: DataType.STRING(100),
      allowNull: false,
    })
    name!: string;
  
    @Column({
      type: DataType.STRING(100),
      allowNull: false,
      unique: true,
    })
    email!: string;
  
    @Column({
      type: DataType.STRING(15),
      allowNull: false,
    })
    mobileNumber!: string;
  
    @Column({
      type: DataType.STRING(50),
      allowNull: false,
    })
    subject!: string;
  
    @ForeignKey(() => Organization)
    @Column({
      type: DataType.INTEGER,
      allowNull: false,
    })
    organizationId!: number;
  
    @CreatedAt
    createdAt?: Date;
  
    @UpdatedAt
    updatedAt?: Date;
  }
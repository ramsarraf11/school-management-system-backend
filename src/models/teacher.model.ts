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
  import Organization from './organization.model';
  
  @Table({
    tableName: 'teachers',
    timestamps: true,
    createdAt: 'CreatedAt',
    updatedAt: 'UpdatedAt',
  })
  export default class Teacher extends Model {
    @Column({
      type: DataType.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    })
    Id!: number;
  
    @Column({
      type: DataType.STRING(100),
      allowNull: false,
    })
    Name!: string;
  
    @Column({
      type: DataType.STRING(100),
      allowNull: false,
      unique: true,
    })
    Email!: string;
  
    @Column({
      type: DataType.STRING(15),
      allowNull: false,
    })
    MobileNumber!: string;
  
    @Column({
      type: DataType.STRING(50),
      allowNull: false,
    })
    Subject!: string;
  
    @ForeignKey(() => Organization)
    @Column({
      type: DataType.INTEGER,
      allowNull: false,
    })
    OrganizationId!: number;

    @BelongsTo(() => Organization)
    organization!: Organization;
  
    @CreatedAt
    CreatedAt?: Date;
  
    @UpdatedAt
    UpdatedAt?: Date;
  }
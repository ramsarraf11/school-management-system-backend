import { Table, Model, Column, DataType, Default, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Role from './role.model';
import Organization from './organization.model';

@Table({
  tableName: 'users',
  timestamps: true,
    createdAt: 'CreatedAt',
    updatedAt: 'UpdatedAt', // adds createdAt and updatedAt
})
export default class User extends Model {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  })
  Id!: number;

  @Column({
    type: DataType.STRING(128),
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
    type: DataType.STRING(50),
    allowNull: false,
  })
  Username!: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  Password!: string;

  @Default(true)
  @Column({
    type: DataType.BOOLEAN,
  })
  IsActive!: boolean;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  LastLogin!: Date | null;

  @ForeignKey(() => Role)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  RoleId!: number;

  @Column({ type: DataType.STRING, allowNull: true })
  StudentId!: string | null;

  @Column({ type: DataType.INTEGER, allowNull: true })
  TeacherId!: number | null;

  @BelongsTo(() => Role)
  role!: Role;

  @ForeignKey(() => Organization)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  OrganizationId!: number;

  @BelongsTo(() => Organization)
  organization!: Organization;

  CreatedAt?: Date;
  UpdatedAt?: Date;
  DeletedAt?: any;
}
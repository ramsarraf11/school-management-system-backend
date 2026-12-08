import {
  Table,
  Model,
  Column,
  DataType,
  HasMany,
  CreatedAt,
  UpdatedAt,
} from 'sequelize-typescript';
import User from './user.model';
import RolePermission from './role.permission.model';

@Table({
  tableName: 'roles',
  timestamps: true,
    createdAt: 'CreatedAt',
    updatedAt: 'UpdatedAt',
})
export default class Role extends Model {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  })
  Id!: number;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
    unique: true,
  })
  RoleName!: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
  })
  Description!: string;

  // ✅ One role can have many users
  @HasMany(() => User)
  users!: User[];

  @HasMany(() => RolePermission)
  rolePermissions!: RolePermission[];

  CreatedAt?: Date;
  UpdatedAt?: Date;
  DeletedAt?: Date;
}

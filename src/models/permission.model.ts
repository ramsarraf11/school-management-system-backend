import {
    Table,
    Model,
    Column,
    DataType,
    ForeignKey,
    BelongsTo,
    HasMany,
    CreatedAt,
    UpdatedAt,
} from 'sequelize-typescript';
import Role from './role.model';
import RolePermission from './role.permission.model';

@Table({
    tableName: 'permissions',
    timestamps: true,
    createdAt: 'CreatedAt',
    updatedAt: 'UpdatedAt',
})
export default class Permission extends Model {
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
    PermissionName!: string; // e.g., CREATE_ORGANIZATION, VIEW_ORGANIZATION

    @HasMany(() => RolePermission)
    rolePermissions!: RolePermission[];

    @CreatedAt
    CreatedAt?: Date;

    @UpdatedAt
    UpdatedAt?: Date;
}
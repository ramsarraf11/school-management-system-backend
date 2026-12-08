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
import Role from './role.model';
import Permission from './permission.model';

@Table({
    tableName: 'role_permissions',
    timestamps: true,
    createdAt: 'CreatedAt',
    updatedAt: 'UpdatedAt',
})
export default class RolePermission extends Model {
    @Column({
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    })
    Id!: number;

    @ForeignKey(() => Role)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    RoleId!: number;

    @BelongsTo(() => Role)
    role!: Role;

    @ForeignKey(() => Permission)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    PermissionId!: number;

    @BelongsTo(() => Permission)
    permission!: Permission;

    @CreatedAt
    CreatedAt?: Date;

    @UpdatedAt
    UpdatedAt?: Date;
}
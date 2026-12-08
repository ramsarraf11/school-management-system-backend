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
    tableName: 'departments',
    timestamps: true,
    createdAt: 'CreatedAt',
    updatedAt: 'UpdatedAt',
})
export default class Department extends Model {
    @Column({
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    })
    Id!: number;

    @Column({
        type: DataType.STRING(100),
        allowNull: false,
        // unique: true // ❌ REMOVE this unless absolutely needed
    })
    DepartmentName!: string;

    @Column({
        type: DataType.STRING(255),
        allowNull: true,
    })
    Description?: string;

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

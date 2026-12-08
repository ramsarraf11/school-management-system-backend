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
import Organization from './organization.model';
import Student from './student.model';

@Table({
    tableName: 'classes',
    timestamps: true,
    createdAt: 'CreatedAt',
    updatedAt: 'UpdatedAt',
})
export default class Class extends Model {
    @Column({
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    })
    Id!: number;

    @Column({
        type: DataType.STRING(100),
        allowNull: false,
        unique: true, // ✅ keep if each class name must be unique
    })
    Name!: string;

    @Column({
        type: DataType.FLOAT,
        allowNull: false,
    })
    Fee!: number;

    @ForeignKey(() => Organization)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    OrganizationId!: number;

    @BelongsTo(() => Organization)
    organization!: Organization;

    @HasMany(() => Student)
    students!: Student[];

    @CreatedAt
    CreatedAt?: Date;

    @UpdatedAt
    UpdatedAt?: Date;
}
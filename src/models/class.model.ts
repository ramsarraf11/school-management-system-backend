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
    tableName: 'classes',
    timestamps: true,
})
export default class Class extends Model {
    @Column({
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    })
    id!: number;

    @Column({
        type: DataType.STRING(100),
        allowNull: false,
        unique: true, // ✅ keep if each class name must be unique
    })
    name!: string;

    @Column({
        type: DataType.FLOAT,
        allowNull: false,
    })
    fee!: number;

    @ForeignKey(() => Organization)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    organizationId!: number;

    @BelongsTo(() => Organization)
    organization!: Organization;

    @CreatedAt
    createdAt?: Date;

    @UpdatedAt
    updatedAt?: Date;
}
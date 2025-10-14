import {
    Table,
    Model,
    Column,
    DataType,
    ForeignKey,
    BelongsTo,
    CreatedAt,
    UpdatedAt,
    PrimaryKey,
} from 'sequelize-typescript';

@Table({
    tableName: 'complaints',
    timestamps: true,
})
export default class Complaint extends Model{

    @Column ({
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    })
    id!: number;

    @Column({
        type: DataType.ENUM(
            'Academic Concerns',
            'Safety Concerns',
            'Discrimination',
            'Administrative Issues',
            'Staff Misconduct'
        ),
        allowNull: false,
    })
    complaintType!: string;

    @Column ({
        type: DataType.STRING(100),
        allowNull: false,
    })
    complaintBy!: string; //complainants' name

    @Column ({
        type: DataType.STRING,
        allowNull: false,
    })
    phone!: string;

    @Column ({
        type: DataType.TEXT,
        allowNull: false,
    })
    description!: string;

     @Column ({
        type: DataType.DATEONLY,
        allowNull: false,
    })
    date!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    actionTaken!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    assigned!: string;

    @CreatedAt
    createdAt?: Date;

    @UpdatedAt
    updatedAt?: Date;
}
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
    tableName: 'phonecall_log',
    timestamps: true,
})
export default class PhonecallLog extends Model{

    @Column ({
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    })
    id!: number;

    @Column ({
        type: DataType.STRING(100),
        allowNull: false,
    })
    name!: string;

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
        type: DataType.TIME,
        allowNull: false,
    })
    callDuration!: string;

    @Column({
        type: DataType.ENUM(
            'Incoming',
            'Outgoing',
        ),
        allowNull: false,
    })
    callType!: string;

    @CreatedAt
    createdAt?: Date;

    @UpdatedAt
    updatedAt?: Date;
}
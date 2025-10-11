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
    tableName: 'visitor_book',
    timestamps: true,
})
export default class VisitorBook extends Model{

    @Column ({
        type: DataType.INTEGER,  
        primaryKey: true,
        autoIncrement: true,
    })
    id!: number;

     @Column ({
        type: DataType.DATEONLY,
        allowNull: false,
    })
    date!: string;

    @Column({
        type: DataType.STRING(100),
        allowNull: false,
    })
    nameofVisitor!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    purposeOfVisit!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    notes!: string;

    @Column({
        type: DataType.TIME,
        allowNull: false,
    })
    In_Time!: string;

    @Column({
        type: DataType.TIME,
        allowNull: false,
    })
    Out_Time!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    contact!: string;

     @CreatedAt
    createdAt?: Date;

    @UpdatedAt
    updatedAt?: Date;
}
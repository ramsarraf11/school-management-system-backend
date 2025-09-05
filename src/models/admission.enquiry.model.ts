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

@Table ({
    tableName : 'admission_enquiry',
    timestamps : true,
})
export default class AdmissionEnquiry extends Model {
    @Column({
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    })
    id!: number;

    @Column({
        type: DataType.STRING(100),
        allowNull: false,
    })
    name!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    phone!: string;

    @Column({
        type: DataType.STRING(100),
        allowNull: false,
    })
    email!: string;

     @Column({
        type: DataType.TEXT,
        allowNull: false,
    })
    address!: string;

     @Column({
        type: DataType.TEXT,
        allowNull: true,
    })
    description!: string;

     @Column({
        type: DataType.DATEONLY,
        allowNull: false,
    })
    enquiryDate!: string;

     @Column({
        type: DataType.ENUM(
            'Google Search',
            'Current Student/Alumni',
            'Friends/Colleagues',
            'School Website',
            'Educational Websites/Blogs/Content Creators',
            'Newspaper',
            'Word of Mouth',
            'Social Media',
            'Other',
        ),
        allowNull: false,
    })
    source!: string;

   
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    className!: number;

     @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    numberOfChildren!: number;

     @CreatedAt
    createdAt?: Date;

    @UpdatedAt
    updatedAt?: Date;
}
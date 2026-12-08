import {
    Table,
    Model,
    Column,
    DataType,
    ForeignKey,
    BelongsTo,
    HasMany,
    Default,
} from 'sequelize-typescript';
import Organization from './organization.model';
import Shift from './shift.model';
import Role from './role.model';
import Department from './department.model';
import Designation from './designation.model';
import Leave from './leave.model';
import Payroll from './payroll.model';

@Table({
    tableName: 'employees',
    timestamps: true,
    createdAt: 'CreatedAt',
    updatedAt: 'UpdatedAt',
})
export default class Employee extends Model {
    @Column({
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    })
    Id!: number;

    @Column({ type: DataType.STRING, allowNull: false })
    EmployeeNumber!: string;

    @Column({ type: DataType.STRING, allowNull: false })
    FirstName!: string;

    @Column({ type: DataType.STRING, allowNull: false })
    LastName!: string;

    @Column({ type: DataType.STRING, allowNull: false })
    PanNumber!: string;

    @Column({ type: DataType.STRING, allowNull: true })
    Aadhaar?: string;

    @ForeignKey(() => Role)
    @Column({ type: DataType.INTEGER, allowNull: false })
    RoleId!: number;

    @BelongsTo(() => Role)
    role!: Role;

    @ForeignKey(() => Department)
    @Column({ type: DataType.INTEGER, allowNull: false })
    DepartmentId!: number;

    @BelongsTo(() => Department)
    department!: Department;

    @ForeignKey(() => Designation)
    @Column({ type: DataType.INTEGER, allowNull: false })
    DesignationId!: number;

    @BelongsTo(() => Designation)
    designation!: Designation;

    @Column({ type: DataType.STRING, allowNull: false })
    Gender!: string;

    @Column({ type: DataType.STRING, allowNull: false })
    Email!: string;

    @Column({ type: DataType.DATEONLY, allowNull: false })
    DateOfBirth!: string;

    @Column({ type: DataType.DATEONLY, allowNull: false })
    DateOfJoining!: string;

    @Column({ type: DataType.STRING, allowNull: true })
    BloodGroup?: string;

    @Column({ type: DataType.STRING, allowNull: false })
    ContactNumber!: string;

    @Column({ type: DataType.STRING, allowNull: true })
    Education?: string;

    @ForeignKey(() => Shift)
    @Column({ type: DataType.INTEGER, allowNull: true })
    ShiftId!: number | null; // Foreign key to the Shift model

    @BelongsTo(() => Shift)
    shift!: Shift; // Association to fetch the shift assigned to the employee

    @Column({ type: DataType.TEXT, allowNull: true })
    Address?: string;

    @Column({ type: DataType.STRING, allowNull: true })
    ProfilePhotoUrl?: string;

    @Column({
        type: DataType.JSON,
        allowNull: true,
    })
    Experience?: {
        name: string;
        from: string;
        to: string;
        fileUrl?: string;
    }[];

    // Payroll Info
    @Column({ type: DataType.ENUM('Permanent', 'Contract', 'Temporary'), allowNull: false })
    EmploymentType!: 'Permanent' | 'Contract' | 'Temporary';

    @Column({ type: DataType.FLOAT, allowNull: false })
    BasicPay!: number;

    @Column({ type: DataType.FLOAT, allowNull: true })
    ItDeclarationPerYear?: number;

    @Column({ type: DataType.FLOAT, allowNull: false })
    NetAmount!: number;

    @Column({ type: DataType.FLOAT, allowNull: true })
    AllowanceDA?: number;

    @Column({ type: DataType.FLOAT, allowNull: true })
    AllowanceHRA?: number;

    @Column({ type: DataType.FLOAT, allowNull: true })
    DeductionPTax?: number;

    // Optional organization link
    @ForeignKey(() => Organization)
    @Column({ type: DataType.INTEGER, allowNull: true })
    OrganizationId!: number | null;

    @BelongsTo(() => Organization)
    organization?: Organization;

    @HasMany(() => Leave)
    leaves!: Leave[];

    @HasMany(() => Payroll)
    payrolls!: Payroll[];

    @Default(true)
    @Column({ type: DataType.BOOLEAN })
    IsActive!: boolean;

    CreatedAt?: Date;
    UpdatedAt?: Date;
}
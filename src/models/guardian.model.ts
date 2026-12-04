import {
  Table,
  Model,
  Column,
  DataType,
  ForeignKey,
  BelongsTo,
  HasMany,
} from 'sequelize-typescript';
import Organization from './organization.model';
import Student from './student.model';

@Table({
  tableName: 'guardians',
  timestamps: true,
})
export default class Guardian extends Model {
  @Column({ type: DataType.STRING })
  fullName!: string;

  @Column({ type: DataType.STRING })
  panNumber?: string;

  @Column({ type: DataType.STRING })
  relationToStudent!: string; // e.g., Father, Mother, Uncle

  @Column({ type: DataType.STRING })
  phone!: string;

  @Column({ type: DataType.STRING, allowNull: true })
  email?: string;

  @Column({ type: DataType.STRING })
  occupation?: string;

  @Column({ type: DataType.STRING })
  education?: string;

  @Column({ type: DataType.STRING, allowNull: true })
  annualIncome?: string;

  @Column({ type: DataType.STRING })
  address?: string;

  @ForeignKey(() => Organization)
  @Column({ 
    type: DataType.INTEGER, 
    allowNull: false, 
    onDelete: 'CASCADE' })
  organizationId!: number;

  @BelongsTo(() => Organization)
  organization!: Organization;

  @HasMany(() => Student)
  students!: Student[];
}
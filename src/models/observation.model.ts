import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Organization from './organization.model';
import Student from './student.model';
import ObservationType from './observation.type.model';

@Table({ tableName: 'observations', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class Observation extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @ForeignKey(() => Student)
  @Column({ type: DataType.STRING, allowNull: false })
  StudentId!: string;

  @ForeignKey(() => ObservationType)
  @Column({ type: DataType.INTEGER, allowNull: false })
  ObservationTypeId!: number;

  @Column({ type: DataType.DATEONLY, allowNull: false })
  Date!: string;

  @Column({ type: DataType.TEXT, allowNull: true })
  Remark?: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;

  @BelongsTo(() => Student)
  student!: Student;

  @BelongsTo(() => ObservationType)
  observationType!: ObservationType;
}

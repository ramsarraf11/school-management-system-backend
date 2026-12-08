import { Table, Model, Column, DataType, ForeignKey } from 'sequelize-typescript';
import Organization from './organization.model';

@Table({ tableName: 'holidays', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class Holiday extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING(150), allowNull: false })
  Title!: string;

  @Column({ type: DataType.DATEONLY, allowNull: false })
  StartDate!: string;

  @Column({ type: DataType.DATEONLY, allowNull: true })
  EndDate?: string;

  @Column({ type: DataType.STRING(255), allowNull: true })
  Description?: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;
}

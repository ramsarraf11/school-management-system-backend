import { Table, Model, Column, DataType, ForeignKey } from 'sequelize-typescript';
import Organization from './organization.model';

@Table({ tableName: 'notices', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class Notice extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING(200), allowNull: false })
  Title!: string;

  @Column({ type: DataType.TEXT, allowNull: false })
  Message!: string;

  @Column({ type: DataType.STRING(20), allowNull: false, defaultValue: 'All' })
  Audience!: 'All' | 'Students' | 'Teachers' | 'Staff';

  @Column({ type: DataType.DATEONLY, allowNull: false })
  PublishDate!: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;
}

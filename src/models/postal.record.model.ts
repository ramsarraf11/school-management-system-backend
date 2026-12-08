import { Table, Model, Column, DataType, ForeignKey } from 'sequelize-typescript';
import Organization from './organization.model';

@Table({ tableName: 'postal_records', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class PostalRecord extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING(10), allowNull: false })
  Type!: 'DISPATCH' | 'RECEIVE';

  @Column({ type: DataType.STRING(150), allowNull: true })
  FromTitle?: string;

  @Column({ type: DataType.STRING(150), allowNull: true })
  ToTitle?: string;

  @Column({ type: DataType.STRING(50), allowNull: true })
  RefNo?: string;

  @Column({ type: DataType.STRING(255), allowNull: true })
  Address?: string;

  @Column({ type: DataType.DATEONLY, allowNull: false })
  Date!: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;
}

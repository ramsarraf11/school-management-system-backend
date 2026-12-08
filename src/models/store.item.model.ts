import { Table, Model, Column, DataType, ForeignKey } from 'sequelize-typescript';
import Organization from './organization.model';

@Table({ tableName: 'store_items', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class StoreItem extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING(150), allowNull: false })
  Name!: string;

  @Column({ type: DataType.STRING(100), allowNull: true })
  Category?: string;

  @Column({ type: DataType.STRING(30), allowNull: true })
  Unit?: string;

  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 0 })
  Quantity!: number;

  @Column({ type: DataType.FLOAT, allowNull: false, defaultValue: 0 })
  UnitPrice!: number;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;
}

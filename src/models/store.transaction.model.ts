import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Organization from './organization.model';
import StoreItem from './store.item.model';

@Table({ tableName: 'store_transactions', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class StoreTransaction extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @ForeignKey(() => StoreItem)
  @Column({ type: DataType.INTEGER, allowNull: false })
  ItemId!: number;

  @Column({ type: DataType.STRING(5), allowNull: false })
  Type!: 'IN' | 'OUT';

  @Column({ type: DataType.INTEGER, allowNull: false })
  Quantity!: number;

  @Column({ type: DataType.DATEONLY, allowNull: false })
  Date!: string;

  @Column({ type: DataType.STRING(255), allowNull: true })
  Note?: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;

  @BelongsTo(() => StoreItem)
  item!: StoreItem;
}

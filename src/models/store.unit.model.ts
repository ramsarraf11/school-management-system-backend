import { Table, Model, Column, DataType, ForeignKey } from 'sequelize-typescript';
import Organization from './organization.model';

@Table({ tableName: 'store_units', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class StoreUnit extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING(50), allowNull: false })
  Name!: string;

  @Column({ type: DataType.STRING(255), allowNull: true })
  Description?: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;
}

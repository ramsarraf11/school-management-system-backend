import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Organization from './organization.model';
import IncomeHead from './income.head.model';

@Table({ tableName: 'incomes', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class Income extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @ForeignKey(() => IncomeHead)
  @Column({ type: DataType.INTEGER, allowNull: false })
  HeadId!: number;

  @Column({ type: DataType.STRING(150), allowNull: false })
  Name!: string;

  @Column({ type: DataType.STRING(50), allowNull: true })
  InvoiceNumber?: string;

  @Column({ type: DataType.DATEONLY, allowNull: false })
  Date!: string;

  @Column({ type: DataType.FLOAT, allowNull: false })
  Amount!: number;

  @Column({ type: DataType.STRING(255), allowNull: true })
  Description?: string;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;

  @BelongsTo(() => IncomeHead)
  head!: IncomeHead;
}

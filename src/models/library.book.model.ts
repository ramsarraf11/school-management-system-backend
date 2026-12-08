import { Table, Model, Column, DataType, ForeignKey } from 'sequelize-typescript';
import Organization from './organization.model';

@Table({ tableName: 'library_books', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class LibraryBook extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @Column({ type: DataType.STRING(200), allowNull: false })
  Title!: string;

  @Column({ type: DataType.STRING(150), allowNull: true })
  Author?: string;

  @Column({ type: DataType.STRING(30), allowNull: true })
  Isbn?: string;

  @Column({ type: DataType.STRING(100), allowNull: true })
  Category?: string;

  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 1 })
  TotalCopies!: number;

  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 1 })
  AvailableCopies!: number;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;
}

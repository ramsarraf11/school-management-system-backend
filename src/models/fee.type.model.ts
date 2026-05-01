import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Organization from './organization.model';

@Table({ tableName: 'fee_types', timestamps: true })
export default class FeeType extends Model {
  @Column({ type: DataType.STRING, allowNull: false })
  name!: string; // e.g., Tuition, Transport, Exam

  @Column({ type: DataType.STRING })
  description?: string;

  @Column({ type: DataType.FLOAT, allowNull: false })
  amount!: number;

  @Column({ type: DataType.ENUM('monthly', 'term', 'annual', 'one-time'), allowNull: false })
  frequency!: 'monthly' | 'term' | 'annual' | 'one-time';

  @ForeignKey(() => Organization)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  organizationId!: number;

  @BelongsTo(() => Organization)
  organization!: Organization;
}

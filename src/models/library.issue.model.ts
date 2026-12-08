import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Organization from './organization.model';
import Student from './student.model';
import Employee from './employee.model';
import LibraryBook from './library.book.model';

@Table({ tableName: 'library_issues', timestamps: true, createdAt: 'CreatedAt', updatedAt: 'UpdatedAt' })
export default class LibraryIssue extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  Id!: number;

  @ForeignKey(() => LibraryBook)
  @Column({ type: DataType.INTEGER, allowNull: false })
  BookId!: number;

  @ForeignKey(() => Student)
  @Column({ type: DataType.STRING, allowNull: true })
  StudentId?: string;

  @ForeignKey(() => Employee)
  @Column({ type: DataType.INTEGER, allowNull: true })
  EmployeeId?: number;

  @Column({ type: DataType.DATEONLY, allowNull: false })
  IssueDate!: string;

  @Column({ type: DataType.DATEONLY, allowNull: false })
  DueDate!: string;

  @Column({ type: DataType.DATEONLY, allowNull: true })
  ReturnDate?: string;

  @Column({ type: DataType.STRING(20), allowNull: false, defaultValue: 'Issued' })
  Status!: 'Issued' | 'Returned';

  @Column({ type: DataType.FLOAT, allowNull: false, defaultValue: 0 })
  Fine!: number;

  @ForeignKey(() => Organization)
  @Column({ type: DataType.INTEGER, allowNull: false })
  OrganizationId!: number;

  @BelongsTo(() => LibraryBook)
  book!: LibraryBook;

  @BelongsTo(() => Student)
  student!: Student;

  @BelongsTo(() => Employee)
  employee!: Employee;
}

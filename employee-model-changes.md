# Employee Model Changes (vs develop)

## ✅ Summary of Structural Changes to `Employee` Model

### 🔁 Imports
- Added new imports:
  - `Department`
  - `Role`
  - `Designation`

---

## 🆕 New Fields / Updates
- `employeeNumber`: now marked as `unique: true` (was previously non-unique).
- `roleId`: changed from `STRING` to `INTEGER` and now uses `@ForeignKey(() => Role)`.
- `departmentId`: changed from `STRING` to `INTEGER` and now uses `@ForeignKey(() => Department)`.
- `designationId`: changed from `STRING` to `INTEGER` and now uses `@ForeignKey(() => Designation)`.
- `role`: added `@BelongsTo(() => Role)` association.
- `department`: added `@BelongsTo(() => Department)` association.
- `designation`: added `@BelongsTo(() => Designation)` association.
- `status`: new field with `DataType.ENUM('Active', 'On Leave', 'Resigned', 'Retired')`, default `Active`.
- `isActive`: renamed from `is_active` (camelCase update, model property change).

---

## 🗑️ Removed Fields
The following fields were removed:

- `ItDeclarationPerYear`
- `netAmount`
- `allowanceDA`
- `allowanceHRA`
- `deductionPTax`

---

## 🔧 DataType / Constraint Changes
- Several relationship IDs changed from `STRING` to `INTEGER`.
- `employeeNumber` now has a unique constraint.
- `is_active` renamed to `isActive` (field itself remains `BOOLEAN`, but property name changed).

---

## 🔗 Associations Added
- `@BelongsTo(() => Role)` → `role`
- `@BelongsTo(() => Department)` → `department`
- `@BelongsTo(() => Designation)` → `designation`

Existing associations (unchanged):
- `@ForeignKey(() => Organization)`
- `@ForeignKey(() => Shift)`

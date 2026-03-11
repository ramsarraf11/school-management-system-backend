# Model Changes Summary (Anirudh Branch vs Develop)

## Organization Model Changes (vs develop)

### ✅ Summary of Structural Changes to `Organization` Model

### 🔁 Imports / Formatting
- Changed quote style from single quotes (`'`) to double quotes (`"`) for Sequelize and model imports.
- New model imports added:
  - `Employee`
  - `Designation`

---

### 🆕 New Fields Added
The following fields were newly introduced (or made required with defaults) in this diff:

- `organizationName` (`STRING`, default `"sample organization"`, mapped to DB field `"OrganizationName"`)
- `address` (`TEXT`, non-null, default `"Unknown"`, DB field `"Address"`)
- `city` (`STRING`, non-null, default `"Unknown"`, DB field `"City"`)
- `state` (`STRING`, non-null, default `"Unknown"`, DB field `"State"`)
- `country` (`STRING`, non-null, default `"India"`, DB field `"Country"`)
- `pincode` (`STRING(10)`, non-null, default `"000000"`, DB field `"Pincode"`)
- `phone` (`STRING`, non-null, unique, DB field `"Phone"`)
- `email` (`STRING`, non-null, unique, DB field `"Email"`)
- `website` (`STRING`, default `"currently unavailable"`, DB field `"Website"`)
- `logoUrl` (`STRING`, default `"currently unavailable"`, DB field `"LogoUrl"`)
- `establishedYear` (`STRING(10)`, default `"0000"`, DB field `"EstablishedYear"`)
- `isActive` (`BOOLEAN`, default `true`, DB field `"IsActive"`)

---

### 🗑️ Removed Fields
The following fields were removed entirely:

- `ownerName`
- `email` (previous optional version)
- `address` (previous optional version)
- `phone` (previous optional version)
- `pinCode`
- `panNo`
- `taxNo`
- `financialYearStart`
- `financialYearEnd`
- `country` (previous optional version)
- `state` (previous optional version)
- `bankName`
- `accountNumber`
- `branchName`
- `ifscCode`
- `enableGST`

---

### 🔧 DataType / Constraint Changes
- `address` changed from `STRING` (optional) → `TEXT` and became **required** with a default.
- Several previously optional fields are now **required** (`allowNull: false`) with defaults.
- Unique constraints were removed on `orgName` and `email`/`phone` (but later `phone` and `email` become unique again in the new model).

---

### 🔗 Associations Added
New associations added to the model:

- `@HasMany(() => Designation)` → `designations!: Designation[]`
- `@HasMany(() => Employee)` → `employees!: Employee[]`

Existing associations remain:
- `@HasMany(() => User)` → `users!: User[]`
- `@HasMany(() => Department)` → `departments!: Department[]`

---

### 🧩 Timestamp Columns Mapping
- `@CreatedAt` now explicitly includes `@Column({ field: "CreatedAt" })`
- `@UpdatedAt` now explicitly includes `@Column({ field: "UpdatedAt" })`

---

## Employee Model Changes (vs develop)

### ✅ Summary of Structural Changes to `Employee` Model

### 🔁 Imports
- Added new imports:
  - `Department`
  - `Role`
  - `Designation`

---

### 🆕 New Fields / Updates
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

### 🗑️ Removed Fields
The following fields were removed:

- `ItDeclarationPerYear`
- `netAmount`
- `allowanceDA`
- `allowanceHRA`
- `deductionPTax`

---

### 🔧 DataType / Constraint Changes
- Several relationship IDs changed from `STRING` to `INTEGER`.
- `employeeNumber` now has a unique constraint.
- `is_active` renamed to `isActive` (field itself remains `BOOLEAN`, but property name changed).

---

### 🔗 Associations Added
- `@BelongsTo(() => Role)` → `role`
- `@BelongsTo(() => Department)` → `department`
- `@BelongsTo(() => Designation)` → `designation`

Existing associations (unchanged):
- `@ForeignKey(() => Organization)`
- `@ForeignKey(() => Shift)`

---

## Additional Model Changes

The following models are not present in the develop branch : 

- admission.enquiry
- complaint
- phonecall.log
- student.attendance
- visitor.book

import Joi from "joi";

// export const employeeSchema = Joi.object({
//   employeeNumber: Joi.string(),
//   firstName: Joi.string(),
//   lastName: Joi.string(),
//   panNumber: Joi.string(),
//   aadhaar: Joi.string().optional(),
//   roleId: Joi.string(),
//   departmentId: Joi.string(),
//   designationId: Joi.string(),
//   gender: Joi.string().valid('Male', 'Female', 'Other'),
//   email: Joi.string().email(),
//   dateOfBirth: Joi.date(),
//   dateOfJoining: Joi.date(),
//   bloodGroup: Joi.string().optional(),
//   contactNumber: Joi.string(),
//   education: Joi.string().optional(),
//   assignShift: Joi.string().optional(),
//   address: Joi.string().optional(),
//   profilePhotoUrl: Joi.string().optional(),
//   employmentType: Joi.string().valid('Permanent', 'Contract', 'Temporary'),
//   basicPay: Joi.number(),
//   ItDeclarationPerYear: Joi.number().optional(),
//   netAmount: Joi.number(),
//   allowanceDA: Joi.number().optional(),
//   allowanceHRA: Joi.number().optional(),
//   deductionPTax: Joi.number().optional(),
//   organizationId: Joi.number().optional(),
// });

export const employeeCreateSchema = Joi.object({
  employeeNumber: Joi.string().required(),

  firstName: Joi.string().required(),
  lastName: Joi.string().required(),

  panNumber: Joi.string().required(),
  aadhaar: Joi.string().optional(),

  roleId: Joi.number().integer().required(),
  departmentId: Joi.number().integer().required(),
  designationId: Joi.number().integer().required(),

  gender: Joi.string().valid("Male", "Female", "Other").required(),

  email: Joi.string().email().required(),

  dateOfBirth: Joi.date().required(),
  dateOfJoining: Joi.date().required(),

  bloodGroup: Joi.string().optional(),

  contactNumber: Joi.string().required(),

  education: Joi.string().optional(),

  shiftId: Joi.number().integer().optional(),

  address: Joi.string().optional(),

  profilePhotoUrl: Joi.string().optional(),

  experience: Joi.array().items(
    Joi.object({
      name: Joi.string().required(),
      from: Joi.string().required(),
      to: Joi.string().required(),
      fileUrl: Joi.string().optional(),
    })
  ),

  employmentType: Joi.string()
    .valid("Permanent", "Contract", "Temporary")
    .required(),

  basicPay: Joi.number().required(),

  // System-controlled fields — client must NOT send these
  status : Joi.forbidden(),
  organizationId: Joi.forbidden(),
  isActive : Joi.forbidden()
});

export const employeeUpdateSchema = Joi.object({
  employeeNumber: Joi.string().optional(),

  firstName: Joi.string().optional(),
  lastName: Joi.string().optional(),

  panNumber: Joi.string().optional(),
  aadhaar: Joi.string().optional(),

  roleId: Joi.number().integer().optional(),
  departmentId: Joi.number().integer().optional(),
  designationId: Joi.number().integer().optional(),

  gender: Joi.string()
    .valid('Male', 'Female', 'Other')
    .optional(),

  email: Joi.string().email().optional(),

  dateOfBirth: Joi.date().optional(),
  dateOfJoining: Joi.date().optional(),

  bloodGroup: Joi.string().optional(),

  contactNumber: Joi.string().optional(),

  education: Joi.string().optional(),

  shiftId: Joi.number().integer().optional(),

  address: Joi.string().optional(),

  profilePhotoUrl: Joi.string().optional(),

  experience: Joi.array()
    .items(
      Joi.object({
        name: Joi.string().required(),
        from: Joi.string().required(),
        to: Joi.string().required(),
        fileUrl: Joi.string().optional(),
      })
    )
    .optional(),

  employmentType: Joi.string()
    .valid('Permanent', 'Contract', 'Temporary')
    .optional(),

  basicPay: Joi.number().optional(),

  // Allowed on update
  status: Joi.string()
    .valid('Active', 'On Leave', 'Resigned', 'Retired')
    .optional(),

  isActive: Joi.boolean().optional(),
});


import { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { ResponseHandler } from '../utils/response.handler';

// ====== CREATE STUDENT VALIDATION ======
export const validateCreateStudent = [
    body('ecNumber').withMessage('ecNumber is required'),
    body('admissionNumber').notEmpty().withMessage('admissionNumber is required'),
    body('firstName').withMessage('firstName is required'),
    body('lastName').withMessage('lastName is required'),
    body('dateOfBirth').isISO8601().withMessage('Valid dateOfBirth is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('class').withMessage('class is required'),
    body('section').withMessage('section is required'),
    body('rollNumber').withMessage('rollNumber is required'),
    body('gender').withMessage('gender is required'),
    body('guardianName').withMessage('guardianName is required'),
    body('guardianPhone').withMessage('guardianPhone is required'),
    body('address').withMessage('address is required'),

    // Optional Fields
    body('udiseNumber').optional().isString(),
    body('aadharNumber').optional().isString(),
    body('panNumber').optional().isString(),
    body('mobileNumber').optional().isMobilePhone('en-IN'),
    body('religion').optional().isString(),
    body('bloodGroup').optional().isString(),
    body('admissionDate').optional().isISO8601(),
    body('addressLastAttendedSchool').optional().isString(),
    body('nameLastAttendedSchool').optional().isString(),
    body('classLastAttended').optional().isString(),
    body('lastSchoolAffiliated').optional().isString(),
    body('transferCertificateNo').optional().isString(),
    body('transferCertificateIssueDate').optional().isISO8601(),
    body('height').optional().isString(),
    body('weight').optional().isString(),
    body('isSingleGirlChild').optional().isBoolean(),
    body('isDivyang').optional().isBoolean(),
    body('belongsToEWS').optional().isBoolean(),
    body('guardianEmail').optional().isEmail(),
    body('guardianOccupation').optional().isString(),
    body('guardianEducation').optional().isString(),
    body('annualIncome').optional().isString(),
    body('loginUsername').optional().isString(),
    body('loginPassword').optional().isString(),
    body('profilePhotoUrl').optional().isURL(),
    body('signatureUrl').optional().isURL(),
    body('uploadFilesUrl').optional().isURL(),

    (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            ResponseHandler.failure(req, res, 'Validation failed', 400, new Error(errors.array().map(err => err.msg).join(', ')));
        }
        next();
    },
];

// ====== UPDATE STUDENT VALIDATION ======
// export const validateUpdateStudent = [
//   param('id').isInt().withMessage('Student ID must be an integer'),
//   ...validateCreateStudent.map(rule => rule.builder ? rule.optional() : rule),
// ];

// // ====== GET STUDENT BY ID ======
// export const validateGetStudentById = [
//   param('id').isInt().withMessage('Student ID must be an integer'),
//   (req: Request, res: Response, next: NextFunction) => {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({ errors: errors.array() });
//     }
//     next();
//   },
// ];

// ====== DELETE STUDENT ======
export const validateDeleteStudent = [
    param('id').isInt().withMessage('Student ID must be an integer'),
    (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    },
];

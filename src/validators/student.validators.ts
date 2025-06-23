import { body, param, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';
import { ResponseHandler } from '../utils/response.handler';

/**
 * Validation rules for creating a student.
 */
export const validateCreateStudent = [
    body('ecNumber').notEmpty().withMessage('ecNumber is required'),
    body('admissionNumber').notEmpty().withMessage('admissionNumber is required'),
    body('firstName').notEmpty().withMessage('firstName is required'),
    body('lastName').notEmpty().withMessage('lastName is required'),
    body('dateOfBirth').isISO8601().withMessage('dateOfBirth must be a valid date'),
    body('email').isEmail().withMessage('email must be valid'),
    body('mobileNumber').isMobilePhone('en-IN').withMessage('mobileNumber must be valid'),
    body('class').notEmpty().withMessage('class is required'),
    body('section').notEmpty().withMessage('section is required'),
    body('rollNumber').notEmpty().withMessage('rollNumber is required'),
    body('gender').notEmpty().withMessage('gender is required'),
    body('religion').optional().isString().withMessage('religion must be a string'),

    (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            ResponseHandler.failure(req, res, 'Validation failed', 400, new Error(errors.array().map(err => err.msg).join(', ')));
        }
        next();
    },
];

/**
 * Validation rules for updating a student.
 */
export const validateUpdateStudent = [
    param('id').isInt().withMessage('Student ID must be an integer'),
    body('ecNumber').optional().notEmpty().withMessage('ecNumber must not be empty'),
    body('admissionNumber').optional().notEmpty().withMessage('admissionNumber must not be empty'),
    body('firstName').optional().notEmpty().withMessage('firstName must not be empty'),
    body('lastName').optional().notEmpty().withMessage('lastName must not be empty'),
    body('dateOfBirth').optional().isISO8601().withMessage('dateOfBirth must be a valid date'),
    body('email').optional().isEmail().withMessage('email must be valid'),
    body('mobileNumber').optional().isMobilePhone('en-IN').withMessage('mobileNumber must be valid'),
    body('class').optional().notEmpty().withMessage('class must not be empty'),
    body('section').optional().notEmpty().withMessage('section must not be empty'),
    body('rollNumber').optional().notEmpty().withMessage('rollNumber must not be empty'),
    body('gender').optional().notEmpty().withMessage('gender must not be empty'),
    body('religion').optional().isString().withMessage('religion must be a string'),

    (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            ResponseHandler.failure(req, res, 'Validation failed', 400, new Error(errors.array().map(err => err.msg).join(', ')));
        }
        next();
    },
];

/**
 * Validation rules for getting a student by ID.
 */
export const validateGetStudentById = [
    param('id').isInt().withMessage('Student ID must be an integer'),

    (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    },
];

/**
 * Validation rules for deleting a student.
 */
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
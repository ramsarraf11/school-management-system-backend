import { body } from 'express-validator';
import { validationResultHandler } from '../utils/validation.result.handler';

// 📌 Validator for creating a Fee Type
export const validateCreateFeeType = [
  body('name').notEmpty().withMessage('Fee type name is required'),
  body('amount').isFloat({ gt: 0 }).withMessage('Amount must be a number greater than 0'),
  body('frequency')
    .isIn(['monthly', 'term', 'annual', 'one-time'])
    .withMessage('Frequency must be one of: monthly, term, annual, one-time'),
  validationResultHandler,
];

// 📌 Validator for assigning fees to a student
export const validateAssignFee = [
  body('studentId').isString().notEmpty().withMessage('studentId is required'),
  body('feeTypeId').isInt().withMessage('feeTypeId must be an integer'),
  body('session').notEmpty().withMessage('Session is required (e.g., 2025-2026)'),
  body('customAmount')
    .optional()
    .isFloat({ gt: 0 })
    .withMessage('customAmount, if provided, must be a number greater than 0'),
  validationResultHandler,
];

// 📌 Validator for collecting a fee payment
export const validateCollectFee = [
  body('studentId').isString().notEmpty().withMessage('studentId is required'),
  body('feeTypeId').isInt().withMessage('feeTypeId must be an integer'),
  body('paidAmount').isFloat({ gt: 0 }).withMessage('Paid amount must be a number greater than 0'),
  body('paidOn').isISO8601().withMessage('paidOn must be a valid ISO date'),
  body('receiptNumber').optional().isString(),
  validationResultHandler,
];

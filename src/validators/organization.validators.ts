import { body } from 'express-validator';

export const createOrganizationValidator = [
  body('organizationName')
    .notEmpty().withMessage('Organization name is required.')
    .isLength({ max: 255 }).withMessage('Organization name must not exceed 255 characters.'),

  body('address')
    .notEmpty().withMessage('Address is required.')
    .isLength({ max: 500 }).withMessage('Address must not exceed 500 characters.'),

  body('city')
    .notEmpty().withMessage('City is required.')
    .isLength({ max: 100 }).withMessage('City must not exceed 100 characters.'),

  body('state')
    .notEmpty().withMessage('State is required.')
    .isLength({ max: 100 }).withMessage('State must not exceed 100 characters.'),

  body('country')
    .notEmpty().withMessage('Country is required.')
    .isLength({ max: 100 }).withMessage('Country must not exceed 100 characters.'),

  body('pincode')
    .notEmpty().withMessage('Pincode is required.')
    .matches(/^[0-9]{6}$/).withMessage('Pincode must be a valid 6-digit number.'),

  body('phone')
    .notEmpty().withMessage('Phone is required.')
    .matches(/^[0-9]{10}$/).withMessage('Phone number must be a valid 10-digit number.'),

  body('email')
    .notEmpty().withMessage('Email is required.')
    .isEmail().withMessage('Email must be a valid email address.')
    .isLength({ max: 255 }).withMessage('Email must not exceed 255 characters.'),

  body('website')
    .optional()
    .isURL().withMessage('Website must be a valid URL.'),

  body('logoUrl')
    .optional()
    .isURL().withMessage('LogoUrl must be a valid URL.'),

  body('establishedYear')
    .optional()
    .isLength({ max: 10 }).withMessage('EstablishedYear must not exceed 10 characters.'),

  body('isActive')
    .optional()
    .isBoolean().withMessage('IsActive must be a boolean value.'),
];
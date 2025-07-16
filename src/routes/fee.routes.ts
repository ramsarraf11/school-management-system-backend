import { Router } from 'express';
import { assignFeesToStudent, collectFee, getStudentFeeReport, createFeeType, getAllFeeTypes } from '../controllers/fee.controller';
import { validateAssignFee, validateCollectFee, validateCreateFeeType } from '../validators/fee.validator';

const feerouter = Router();

// Admin creates fee types
feerouter.post('/fee-types', validateCreateFeeType, createFeeType);
feerouter.get('/fee-types', getAllFeeTypes);

// Admin assigns a fee to a student
feerouter.post('/assign', validateAssignFee, assignFeesToStudent);

// Admin collects fee from student
feerouter.post('/collect', validateCollectFee, collectFee);

// Report: Monthly/Term-wise student fee report
feerouter.get('/report/:studentId', getStudentFeeReport);

export default feerouter;

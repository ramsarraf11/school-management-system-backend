import { Router } from 'express';
import { assignFeesToStudent, collectFee, getStudentFeeReport, createFeeType, getAllFeeTypes, getAllPayments, getAllAssignments } from '../controllers/fee.controller';
import { validateAssignFee, validateCollectFee, validateCreateFeeType } from '../validators/fee.validator';

const feerouter = Router();

feerouter.post('/fee-types', validateCreateFeeType, createFeeType);
feerouter.get('/fee-types', getAllFeeTypes);
feerouter.post('/assign', validateAssignFee, assignFeesToStudent);
feerouter.post('/collect', validateCollectFee, collectFee);
feerouter.get('/report/:studentId', getStudentFeeReport);
feerouter.get('/payments', getAllPayments);
feerouter.get('/assignments', getAllAssignments);

export default feerouter;
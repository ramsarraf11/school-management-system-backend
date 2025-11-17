import { Router } from 'express';
import {
  createOrganization,
  getAllOrganizations,
  getOrganizationById,
  updateOrganization,
  deleteOrganization,
  getUsersByOrganization,
  getOrganizationByEmail,
  searchOrganizations
} from '../controllers/organization.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { authorizeSystemAdmin } from '../middlewares/role.middleware';

const organizationRoutes = Router();

organizationRoutes.post('/', authenticate, createOrganization);
organizationRoutes.get('/search', authenticate, authorizeSystemAdmin, searchOrganizations);
organizationRoutes.get('/email', authenticate, getOrganizationByEmail);
organizationRoutes.get('/', authenticate, getAllOrganizations);
organizationRoutes.get('/:id/users', authenticate, getUsersByOrganization);
organizationRoutes.get('/:id', authenticate, getOrganizationById);
organizationRoutes.put('/:id', authenticate, updateOrganization);
organizationRoutes.delete('/:id', authenticate, deleteOrganization);



export default organizationRoutes;
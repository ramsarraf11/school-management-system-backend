import User from '../models/user.model';
import {
  createClass,
  getClasses,
  getClassById,
  updateClass,
  deleteClass,
} from '../repositories/class.repository';
import { ApiError } from '../utils/api.error';

export const createClassService = async (data: any) => {
  const id = data.userId;
  // fetch organizationId from user
  const user = await User.findOne({ where: { Id: id } });
  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  // attach organizationId to data
  data.organizationId = user.OrganizationId;
  return await createClass(data);
};

export const getClassesService = async (organizationId: number) => {
  return await getClasses(organizationId);
};

export const getClassByIdService = async (id: number) => {
  return await getClassById(id);
};

export const updateClassService = async (id: number, data: any) => {
  return await updateClass(id, data);
};

export const deleteClassService = async (id: number) => {
  return await deleteClass(id);
};
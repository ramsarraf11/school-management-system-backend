import Employee from '../models/employee.model';
import User from '../models/user.model';
import {
  createEmployee,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  searchEmployees,
} from '../repositories/employee.repository';
import { ApiError } from '../utils/api.error';

export const createEmployeeService = async (data: any) => {
  const id = data.userId;
  // fetch organizationId from the user table
  const user = await User.findOne({ where: { id: id } });

  if (!user) {
    throw new ApiError(404, 'School not found');
  }
  // Attach organizationId to data
  data.organizationId = user.organizationId;
  return await createEmployee(data);
};

export const getEmployeeByIdService = async (id: number) => {
  return await getEmployeeById(id);
};

export const updateEmployeeService = async (id: number, data: Partial<Employee>) => {
  return await updateEmployee(id, data);
};

export const deleteEmployeeService = async (id: number) => {
  return await deleteEmployee(id);
};

export const searchEmployeesService = async (query: Partial<Employee>) => {
  return await searchEmployees(query);
};

export const getEmployeeByRoleIdOrName = async (roleId: any, name: any) => {
  return await searchEmployees({ roleId, name });
}

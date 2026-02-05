import Department from "../models/department.model";
import Designation from "../models/designation.model";
import Employee from "../models/employee.model";
import Role from "../models/role.model";
import Shift from "../models/shift.model";
import User from "../models/user.model";
import {
  createEmployee,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  searchEmployees,
} from "../repositories/employee.repository";
import { ApiError } from "../utils/api.error";

export const createEmployeeService = async (data: any) => {
  const id = data.userId;
  // fetch organizationId from the user table
  const user = await User.findOne({ where: { id: id } });

  if (!user) {
    throw new ApiError(404, "School not found");
  }

  //Required Foreign Key Checks for better error handling

  const role = await Role.findByPk(data.roleId);
  if (!role) {
    throw new ApiError(400,"Invalid Role Id");
  }

  const department = await Department.findByPk(data.departmentId);
  if (!department) {
    throw new ApiError(400, "Invalid department Id");
  }

  const designation = await Designation.findByPk(data.designationId);
  if (!designation) {
    throw new ApiError(400, "Invalid designation Id");
  }

  //optional Foreign Key check 

  if(data.shiftId) {
    const shift = await Shift.findByPk(data.shiftId);
    if(! shift) {
      throw new ApiError(400, "Invalid Shift Id");
    }
  }

  // System Controlled Field - Attach organizationId to data
  data.organizationId = user.organizationId;
  return await createEmployee(data);
};

export const getEmployeeByIdService = async (id: number) => {
  return await getEmployeeById(id);
};

export const updateEmployeeService = async (
  id: number,
  data: Partial<Employee>
) => {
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
};

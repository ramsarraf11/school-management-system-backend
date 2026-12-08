import { Op } from 'sequelize';
import Employee from '../models/employee.model';
import { toPascalKeys } from '../utils/case.util';

export const createEmployee = async (data: any) => {
  return await Employee.create(toPascalKeys(data, { ignore: ['userId'] }));
};

export const getEmployeeById = async (id: number) => {
  return await Employee.findByPk(id);
};

export const updateEmployee = async (id: number, data: any) => {
  const employee = await Employee.findByPk(id);
  if (!employee) throw new Error('Employee not found');
  return await employee.update(toPascalKeys(data));
};

export const deleteEmployee = async (id: number) => {
  const employee = await Employee.findByPk(id);
  if (!employee) throw new Error('Employee not found');
  return await employee.destroy();
};

export const searchEmployees = async (query: any) => {
  const { name, ...rest } = query || {};
  const where: any = toPascalKeys(rest);
  if (name) {
    where[Op.or] = [
      { FirstName: { [Op.iLike]: `%${name}%` } },
      { LastName: { [Op.iLike]: `%${name}%` } },
    ];
  }
  return await Employee.findAll({ where });
};
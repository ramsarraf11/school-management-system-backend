import User from '../models/user.model';
import { Op } from 'sequelize';
import { toPascalKeys } from '../utils/case.util';



export const findUserByEmail = async (email: string) => {
    return await User.findOne({ where: { Email: email } });
};

interface CreateUserInput {
    name: string;
    email: string;
    password: string;
    roleId: number;
    username: string;
}

export const createUser = async (data: any) => {
    return await User.create(toPascalKeys(data));
};

export const findUserByIdentifier = async (identifier: string) => {
    return await User.findOne({
      where: {
        [Op.or]: [
          { Email: identifier }, // Match by email
          { Username: identifier }, // Match by username
        ],
      },
    });
};

export const getUserById = async (id: number) => {
  return await User.findByPk(id, {
    attributes: { exclude: ['Password'] },
    include: ['role', 'organization'], // assuming associations are set
  });
};

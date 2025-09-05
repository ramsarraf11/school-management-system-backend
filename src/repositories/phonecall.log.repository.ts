import PhonecallLog from "../models/phonecall.log.model";
import { Op } from "sequelize";

export const createPhonecallLog = async (data: Partial<PhonecallLog>) => {
  return await PhonecallLog.create(data);
};

export const getAllPhonecallLog = async () => {
  return await PhonecallLog.findAll();
};

export const updatePhonecallLog = async (
  id: number,
  data: Partial<PhonecallLog>
) => {
  const callLog = await PhonecallLog.findByPk(id);
  if (!callLog) return console.error("call log does not exist");
  return await callLog.update(data);
};

export const deletePhonecallLog = async (id: number) => {
  const callLog = await PhonecallLog.findByPk(id);
  if (!callLog) return console.error("call Log does not exist");
  return await callLog.destroy();
};

export const searchPhonecallLog = async (filters: {
  name?: string;
  phoneNumber?: number;
  callDuration?: string;
  callType?: string;
  date?: string;
}) => {
  const where: any = {};

  if (filters.name) {
    where.name = { [Op.like]: `%${filters.name}%` };
  }

  if (filters.phoneNumber) {
    where.name = { [Op.like]: `%${filters.phoneNumber}%` };
  }

  if (filters.callDuration) {
    where.className = { [Op.like]: `%${filters.callDuration}%` };
  }

  if (filters.callType) {
    where.className = { [Op.like]: `%${filters.callType}%` };
  }

  if (filters.date) {
    where.date = { [Op.like]: `%${filters.date}%` };
  }

  return PhonecallLog.findAll({ where });
};

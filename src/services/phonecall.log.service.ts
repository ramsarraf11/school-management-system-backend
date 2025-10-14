import User from "../models/user.model";
import {
  createPhonecallLog,
  getAllPhonecallLog,
  updatePhonecallLog,
  deletePhonecallLog,
  searchPhonecallLog,
} from "../repositories/phonecall.log.repository";
import { ApiError } from "../utils/api.error";
import PhonecallLog from "../models/phonecall.log.model";

export const createPhonecallLogService= async (data: any) => {
  // fetch organizationId from the user table
  const id = data.userId;

  const user = await User.findOne({ where: { id: id } });

  if (!user) {
    throw new ApiError(404, "School not found");
  }

  // Attach organizationId to data
  data.organizationId = user.organizationId;
  return await createPhonecallLog(data);
};

export const getAllPhonecallLogService = async () => {
  return await getAllPhonecallLog();
};

export const updatePhonecallLogService = async (
  id: number,
  data: Partial<PhonecallLog>
) => {
  return await updatePhonecallLog(id, data);
};

export const deletePhonecallLogService = async (id: number) => {
  return await deletePhonecallLog(id);
};

export const searchPhonecallLogService = async (filters: {
  name?: string;
  phoneNumber?: number;
  callDuration?: string;
  callType?: string;
  date?: string;
}) => {
  return await searchPhonecallLog(filters);
};

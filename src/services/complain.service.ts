import User from "../models/user.model";
import Complain from "../models/complaint.model";
import {
  createComplaint,
  getAllComplaints,
  updateComplaint,
  deleteComplaint,
  searchComplaint,
} from "../repositories/complaint.repository";
import { ApiError } from "../utils/api.error";

export const createComplaintService = async (data: any) => {
  // fetch organizationId from the user table
  const id = data.userId;

  const user = await User.findOne({ where: { id: id } });

  if (!user) {
    throw new ApiError(404, "School not found");
  }

  // Attach organizationId to data
  data.organizationId = user.organizationId;
  return await createComplaint(data);
};

export const getAllComplaintsService = async () => {
  return await getAllComplaints();
};

export const updateComplaintService = async (
  id: number,
  data: Partial<Complain>
) => {
  return await updateComplaint(id, data);
};

export const deleteComplaintService = async (id: number) => {
  return await deleteComplaint(id);
};

export const searchComplaintService = async (filters: {
  complaintType?: string;
  complaintBy?: string;
  date?: string;
}) => {
  return await searchComplaint(filters);
};

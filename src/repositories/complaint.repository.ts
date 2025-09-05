import Complaint from "../models/complaint.model";
import { Op } from "sequelize";
import { ApiError } from "../utils/api.error";

export const createComplaint = async ( data: Partial<Complaint> ) => {
  return await Complaint.create(data);
};

export const getAllComplaints = async () => {
  return await Complaint.findAll();
};

export const updateComplaint = async (id: number, data: Partial<Complaint>) => {
  const complain = await Complaint.findByPk(id);
  if (!complain) return console.error("complaint does not exist");
  return await complain.update(data);
};

export const deleteComplaint = async (id: number) => {
  const complaint = await Complaint.findByPk(id);
  if (!complaint) throw new ApiError(404, "Complaint does not exist");
  return await complaint.destroy();
};

//search for a complaint based on type, complainant or date
export const searchComplaint = async (filters: {
  complaintType?: string;
  complaintBy?: string;
  date?: string;
}) => {
  const where: any = {};

  if (filters.complaintType) {
    where.name = { [Op.like]: `%${filters.complaintType}%` };
  }

  if (filters.complaintBy) {
    where.className = { [Op.like]: `%${filters.complaintBy}%` };
  }

  if (filters.date) {
    where.date = { [Op.like]: `%${filters.date}%` };
  }

  return Complaint.findAll({ where });
};

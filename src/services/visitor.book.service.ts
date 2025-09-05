import User from "../models/user.model";
import {
  createVisitor,
  getAllVisitors,
  updateVisitor,
  deleteVisitor,
  searchVisitors,
} from "../repositories/visitor.book.repository";
import { ApiError } from "../utils/api.error";
import VisitorBook from "../models/visitor.book.model";

export const createVisitorService = async (data: any) => {
  // fetch organizationId from the user table
  const id = data.userId;

  const user = await User.findOne({ where: { id: id } });

  if (!user) {
    throw new ApiError(404, "School not found");
  }

  // Attach organizationId to data
  data.organizationId = user.organizationId;
  return await createVisitor(data);
};

export const getAllVisitorsService = async () => {
  return await getAllVisitors();
};

export const updateVisitorService = async (
  id: number,
  data: Partial<VisitorBook>
) => {
  return await updateVisitor(id, data);
};

export const deleteVisitorService = async (id: number) => {
  return await deleteVisitor(id);
};

export const searchVisitorsService = async (filters: {
  date?: string;
  nameofVisitor?: string;
  purposeOfVisit?: string;
  contact?: number;
}) => {
  return await searchVisitors(filters);
};

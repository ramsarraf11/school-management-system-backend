import AdmissionEnquiry from "../models/admission.enquiry.model";
import User from "../models/user.model";
import {
  getAllEnquiries,
  createEnquiry,
  updateEnquiry,
  deleteEnquiry,
  searchEnquiries,
} from "../repositories/admission.enquiry.repository";
import { ApiError } from "../utils/api.error";

export const getAllEnquiriesService = async () => {
  return await getAllEnquiries();
};

export const createEnquiryService = async (data: any) => {
  // fetch organizationId from the user table
  const id = data.userId;

  const user = await User.findOne({ where: { id: id } });

  if (!user) {
    throw new ApiError(404, "School not found");
  }

  // Attach organizationId to data
  data.organizationId = user.organizationId;
  return await createEnquiry(data);
};

export const updateEnquiryService = async (id : number, data : Partial<AdmissionEnquiry>) => {
    return await updateEnquiry(id, data);
};

export const deleteEnquiryService = async (id : number) => {
    return await deleteEnquiry(id);
};

export const searchEnquiriesService = async (filters: {
  name?: string;
  className?: string;
  date?: string;
  source?: string;
}) => {
  return await searchEnquiries(filters);
};
import AdmissionEnquiry from "../models/admission.enquiry.model";
import { Op } from "sequelize";

//get a list of all enquiries
export const getAllEnquiries = async () => {
  return await AdmissionEnquiry.findAll();
};

//create a new enquiry
export const createEnquiry = async (data: Partial<AdmissionEnquiry>) => {
  return await AdmissionEnquiry.create(data);
};

//update an enquiry using its ID
export const updateEnquiry = async ( id: number, data: Partial<AdmissionEnquiry> ) => {
  const enquiry = await AdmissionEnquiry.findByPk(id);
  if (!enquiry) return console.error("enquiry does not exist.");
  return await enquiry.update(data);
};

//delete an enquiry using its id
export const deleteEnquiry = async (id: number) => {
  const enquiry = await AdmissionEnquiry.findByPk(id);
  if (!enquiry) return console.log("enquiry does not exist.");
  return await enquiry.destroy();
};

//search for an enquiry based on name, class, source or date
export const searchEnquiries = async (filters: {
  name?: string;
  className?: string;
  date?: string;
  source?: string;
}) => {
  const where: any = {};

  if (filters.name) {
    where.name = { [Op.like]: `%${filters.name}%` };
  }

  if (filters.className) {
    where.className = { [Op.like]: `%${filters.className}%` };
  }

  if (filters.date) {
    where.date = { [Op.like]: `%${filters.date}%` };
  }

  if (filters.source) {
    where.source = { [Op.like]: `%${filters.source}%` };
  }

  return AdmissionEnquiry.findAll({ where });
};

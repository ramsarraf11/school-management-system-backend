import VisitorBook from "../models/visitor.book.model";
import { Op } from "sequelize";

export const createVisitor = async (data: Partial<VisitorBook>) => {
  return await VisitorBook.create(data);
};

export const getAllVisitors = async () => {
  return await VisitorBook.findAll();
};

export const updateVisitor = async (
  id: number,
  data: Partial<VisitorBook>
) => {
  const visitor = await VisitorBook.findByPk(id);
  if (!visitor) return console.error("Visitor entry does not exist");
  return await visitor.update(data);
};

export const deleteVisitor = async (id: number) => {
  const visitor = await VisitorBook.findByPk(id);
  if (!visitor) return console.error("Visitor entry does not exist");
  return await visitor.destroy();
};

export const searchVisitors = async (filters: {
  date?: string;
  nameofVisitor?: string;
  purposeOfVisit?: string;
  contact?: number;
}) => {
  const where: any = {};

  if (filters.date) {
    where.date = { [Op.like]: `%${filters.date}%` };
  }

  if (filters.nameofVisitor) {
    where.nameofVisitor = { [Op.like]: `%${filters.nameofVisitor}%` };
  }

  if (filters.purposeOfVisit) {
    where.purposeOfVisit = { [Op.like]: `%${filters.purposeOfVisit}%` };
  }

  if (filters.contact) {
    where.contact = { [Op.like]: `%${filters.contact}%` };
  }

  return VisitorBook.findAll({ where });
};

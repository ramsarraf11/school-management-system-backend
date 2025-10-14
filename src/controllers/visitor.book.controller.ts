import { Request, Response } from "express";
import {
  createVisitorService,
  getAllVisitorsService,
  updateVisitorService,
  deleteVisitorService,
  searchVisitorsService,
} from "../services/visitor.book.service";
import { ResponseHandler } from "../utils/response.handler";

// Api to Create a new visitor book entry
export const createVisitor = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    let userId = req.user.id;
    const visitorData = { ...req.body, userId };
    const visitor = await createVisitorService(visitorData);
    ResponseHandler.success(
      req,
      res,
      "New Visitor entry created successfully",
      201,
      visitor
    );
  } catch (error) {
    console.error("Error in create visitor book api", error);
    ResponseHandler.failure(
      req,
      res,
      "An error occurred while creating the visitor entry",
      500,
      error instanceof Error ? error : undefined
    );
  }
};

// Api to get all visitor book entries
export const getAllVisitors = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const visitors = await getAllVisitorsService();
    ResponseHandler.success(
      req,
      res,
      "All visitor entries retrieved successfully",
      200,
      visitors
    );
  } catch (error) {
    console.error("Error in get all visitor entries api", error);
    ResponseHandler.failure(
      req,
      res,
      "An error occurred while retrieving visitor entries",
      500,
      error instanceof Error ? error : undefined
    );
  }
};

// Api to update a visitor book entry
export const updateVisitor = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const visitor = await updateVisitorService(
      Number(req.params.id),
      req.body
    );
    ResponseHandler.success(
      req,
      res,
      "Visitor entry updated successfully",
      200,
      visitor
    );
  } catch (error) {
    console.error("Error in update visitor book api:", error);
    ResponseHandler.failure(
      req,
      res,
      "An error occurred while updating the visitor entry",
      500,
      error instanceof Error ? error : undefined
    );
  }
};

// Api to delete a visitor book entry
export const deleteVisitor = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    await deleteVisitorService(Number(req.params.id));
    ResponseHandler.success(
      req,
      res,
      "Visitor entry deleted successfully",
      200
    );
  } catch (error) {
    console.error("Error in delete visitor book api:", error);
    ResponseHandler.failure(
      req,
      res,
      "An error occurred while deleting the visitor entry",
      500,
      error instanceof Error ? error : undefined
    );
  }
};

// Api to search visitor book entries
export const searchVisitors = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const visitors = await searchVisitorsService(req.query);
    ResponseHandler.success(
      req,
      res,
      "Visitor entries retrieved successfully",
      200,
      visitors
    );
  } catch (error) {
    console.error("Error in searching visitor book api:", error);
    ResponseHandler.failure(
      req,
      res,
      "An error occurred while searching visitor entries",
      500,
      error instanceof Error ? error : undefined
    );
  }
};

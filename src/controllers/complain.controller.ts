import { Request, Response } from "express";
import {
  getAllComplaintsService,
  createComplaintService,
  updateComplaintService,
  deleteComplaintService,
  searchComplaintService,
} from "../services/complain.service";
import { ResponseHandler } from "../utils/response.handler";
import { Logger } from "../utils/logger";

// Api to Create a new complaint
export const createComplaint = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    //get user credentials for authentication purposes
    let userId = req.user.id;
    const complaintData = { ...req.body, userId };
    const complaint = await createComplaintService(complaintData);
    ResponseHandler.success(
      req,
      res,
      "Complain created successfully",
      201,
      complaint
    );
  } catch (error) {
    console.error("Error in create complaint api", error);
    ResponseHandler.failure(
      req,
      res,
      "An error occred while creatng the complaint",
      500,
      error instanceof Error ? error : undefined
    );
  }
};

// Api to get all complaints
export const getAllComplaints = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const complaints = await getAllComplaintsService();
    ResponseHandler.success(
      req,
      res,
      "Complaints retrieved successfully",
      200,
      complaints
    );
  } catch (error) {
    console.error("Error in get all complaints api", error);
    ResponseHandler.failure(
      req,
      res,
      "An error occred while retrieving complaints",
      500,
      error instanceof Error ? error : undefined
    );
  }
};

// Api to update an existing complaint
export const updateComplaint = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const complaint = await updateComplaintService(Number(req.params.id), req.body);
    ResponseHandler.success(
      req,
      res,
      "Complaint updated successfully",
      200,
      complaint
    );
  } catch (error) {
    console.error("Error in update complaint api:", error);
    ResponseHandler.failure(
      req,
      res,
      "An error occurred while updating the complaint",
      500,
      error instanceof Error ? error : undefined
    );
  }
};

// Api to delete an existing complaint
export const deleteComplaint = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    await deleteComplaintService(Number(req.params.id));
    ResponseHandler.success(
      req,
      res,
      "Complaint deleted successfully",
      200
    );
  } catch (error) {
    console.error("Error in delete complaint api:", error);
    ResponseHandler.failure(
      req,
      res,
      "An error occurred while deleting the complaint",
      500,
      error instanceof Error ? error : undefined
    );
  }
};

// Api to conduct seach based on type, complainant name and date
export const searchComplaint = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    console.log("Incoming query params:", req.query);

    const complaints = await searchComplaintService(req.query);
    ResponseHandler.success(
      req,
      res,
      "Complaints retrieved successfully",
      200,
      complaints
    );
  } catch (error) {
    console.error("Error in searching complaints api:", error);
    ResponseHandler.failure(
      req,
      res,
      "An error occurred while searching complaints",
      500,
      error instanceof Error ? error : undefined
    );
  }
};

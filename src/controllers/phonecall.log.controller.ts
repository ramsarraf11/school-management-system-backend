import { Request, Response } from "express";
import {
    createPhonecallLogService,
    getAllPhonecallLogService,
    updatePhonecallLogService,
    deletePhonecallLogService,
    searchPhonecallLogService
} from "../services/phonecall.log.service";
import { ResponseHandler } from "../utils/response.handler";
import { Logger } from "../utils/logger";

// Api to Create a new phone call log
export const createPhonecallLog = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    //get user credentials for authentication purposes
    let userId = req.user.id;
    const callLogtData = { ...req.body, userId };
    const callLog = await createPhonecallLogService(callLogtData);
    ResponseHandler.success(
      req,
      res,
      "New Phone call log created successfully",
      201,
      callLog
    );
  } catch (error) {
    console.error("Error in create phone call log api", error);
    ResponseHandler.failure(
      req,
      res,
      "An error occred while creatng the call log",
      500,
      error instanceof Error ? error : undefined
    );
  }
};

// Api to get all phone call logs
export const getAllPhonecallLog = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const callLogs = await getAllPhonecallLogService();
    ResponseHandler.success(
      req,
      res,
      "all call logs retrieved successfully",
      200,
      callLogs
    );
  } catch (error) {
    console.error("Error in get all call logs api", error);
    ResponseHandler.failure(
      req,
      res,
      "An error occred while retrieving cal logs",
      500,
      error instanceof Error ? error : undefined
    );
  }
};

// Api to update an existing phone call log
export const updatePhonecallLog = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const callLog = await updatePhonecallLogService(Number(req.params.id), req.body);
    ResponseHandler.success(
      req,
      res,
      "call log updated successfully",
      200,
      callLog
    );
  } catch (error) {
    console.error("Error in update call log api:", error);
    ResponseHandler.failure(
      req,
      res,
      "An error occurred while updating the phone call log",
      500,
      error instanceof Error ? error : undefined
    );
  }
};

// Api to delete an existing phone call log
export const deletePhonecallLog = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    await deletePhonecallLogService(Number(req.params.id));
    ResponseHandler.success(
      req,
      res,
      "Call log deleted successfully",
      200
    );
  } catch (error) {
    console.error("Error in delete call log api:", error);
    ResponseHandler.failure(
      req,
      res,
      "An error occurred while deleting the call log",
      500,
      error instanceof Error ? error : undefined
    );
  }
};

// Api to conduct seach based on name, phone number, date, call type, call duration
export const searchPhonecallLog = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const callLogs = await searchPhonecallLogService(req.query);
    ResponseHandler.success(
      req,
      res,
      "Call logs retrieved successfully",
      200,
      callLogs
    );
  } catch (error) {
    console.error("Error in searching call logs api:", error);
    ResponseHandler.failure(
      req,
      res,
      "An error occurred while searching call logs",
      500,
      error instanceof Error ? error : undefined
    );
  }
};

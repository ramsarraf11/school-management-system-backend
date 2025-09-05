import { Request, Response } from "express";
import {
  getAllEnquiriesService,
  createEnquiryService,
  updateEnquiryService,
  deleteEnquiryService,
  searchEnquiriesService,
} from "../services/admission.enquiry.service";
import { ResponseHandler } from "../utils/response.handler";
import { Logger } from "../utils/logger";

// Api to Create a new enquiry
export const createEnquiry = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    //get user credentials for authentication purposes
    console.log("👉 req.user: ", req.user);
    let userId = req.user.id;
    console.log("👉 userId: ", userId);
    const enquiryData = { ...req.body, userId };
    console.log("enquiryData: ",enquiryData)
    const enquiry = await createEnquiryService(enquiryData);
    console.log("enquiry: ",enquiry)
    ResponseHandler.success(
      req,
      res,
      "Admission enquiry created successfully",
      201,
      enquiry
    );
  } catch (error : any) {
    console.error("Error in create enquiry api", error);

  // If it's a Sequelize validation error, log details
  if (error.errors) {
    error.errors.forEach((e: any) =>
      console.error(`Field: ${e.path}, Message: ${e.message}`)
    );
  }

  ResponseHandler.failure(
    req,
    res,
    "An error occurred while creating the admission enquiry",
    400,   // 👈 use 400 for validation errors instead of 500
    error instanceof Error ? error.message : error
  );
}


  //   ResponseHandler.failure(
  //     req,
  //     res,
  //     "An error occred while creatng the admission enquiry",
  //     500,
  //     error instanceof Error ? error : undefined
  //   );
  // }
};

// Api to get all enquiries
export const getAllEnquiries = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const enquiries = getAllEnquiriesService();
    ResponseHandler.success(
      req,
      res,
      "Enquiries retrieved successfully",
      200,
      enquiries
    );
  } catch (error) {
    console.error("Error get all enquiries api", error);

    ResponseHandler.failure(
      req,
      res,
      "An error occred while retrieving all enquiries",
      500,
      error instanceof Error ? error : undefined
    );
  }
};

// Api to update an existing enquiry
export const updateEnquiry = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const enquiry = await updateEnquiryService(Number(req.params.id), req.body);
    ResponseHandler.success(
      req,
      res,
      "Admission enquiry updated successfully",
      200,
      enquiry
    );
  } catch (error) {
    console.error("Error updating enquiry:", error);
    ResponseHandler.failure(
      req,
      res,
      "An error occurred while updating the admission enquiry",
      500,
      error instanceof Error ? error : undefined
    );
  }
};

// Api to delete an existing enquiry
export const deleteEnquiry = async (req: Request, res: Response): Promise<void> => {
  try {
    await deleteEnquiryService(Number(req.params.id));
    ResponseHandler.success(req, res, "Admission enquiry deleted successfully", 200);
  } catch (error) {
    console.error("Error deleting enquiry:", error);
    ResponseHandler.failure(
      req,
      res,
      "An error occurred while deleting the admission enquiry",
      500,
      error instanceof Error ? error : undefined
    );
  }
};

// Api to conduct seach based on name, class name, date or source
export const searchEnquiries = async (req: Request, res: Response): Promise<void> => {
  try {
    const enquiries = await searchEnquiriesService(req.query);
    ResponseHandler.success(req, res, "Admission enquiries retrieved successfully", 200, enquiries);
  } catch (error) {
    console.error("Error searching enquiries:", error);
    ResponseHandler.failure(
      req,
      res,
      "An error occurred while searching admission enquiries",
      500,
      error instanceof Error ? error : undefined
    );
  }
};
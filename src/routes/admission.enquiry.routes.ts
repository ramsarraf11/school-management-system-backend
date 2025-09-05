import { Router } from "express";
import {
  createEnquiry,
  getAllEnquiries,
  updateEnquiry,
  deleteEnquiry,
  searchEnquiries,
} from "../controllers/admission.enquiry.controller";
import { authenticate } from "../middlewares/auth.middleware";

const admissionEnquiryRoutes = Router();

// Create a new admission enquiry
admissionEnquiryRoutes.post("/", authenticate, createEnquiry);

// Get all admission enquiries
admissionEnquiryRoutes.get("/", authenticate, getAllEnquiries);

// Update an enquiry by ID
admissionEnquiryRoutes.patch("/:id", authenticate, updateEnquiry);

// Delete an enquiry by ID
admissionEnquiryRoutes.delete("/:id", authenticate, deleteEnquiry);

// Search enquiries by filters (name, className, date, source)
admissionEnquiryRoutes.get("/search", authenticate, searchEnquiries);

export default admissionEnquiryRoutes;

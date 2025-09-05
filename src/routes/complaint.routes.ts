import { Router } from "express";
import {
  createComplaint,
  getAllComplaints,
  updateComplaint,
  deleteComplaint,
  searchComplaint,
} from "../controllers/complain.controller";
import { authenticate } from "..//middlewares/auth.middleware";

const complaintRoutes = Router();

complaintRoutes.post("/", authenticate, createComplaint);

complaintRoutes.get("/search", authenticate, searchComplaint); 

complaintRoutes.get("/", authenticate, getAllComplaints);

complaintRoutes.patch("/:id", authenticate, updateComplaint);

complaintRoutes.delete("/:id", authenticate, deleteComplaint);

export default complaintRoutes;

import { Router } from "express";
import {
  createVisitor,
  getAllVisitors,
  updateVisitor,
  deleteVisitor,
  searchVisitors,
} from "../controllers/visitor.book.controller";
import { authenticate } from "../middlewares/auth.middleware";

const visitorBookRoutes = Router();

visitorBookRoutes.post("/", authenticate, createVisitor);

visitorBookRoutes.get("/", authenticate, getAllVisitors);

visitorBookRoutes.patch("/:id", authenticate, updateVisitor);

visitorBookRoutes.delete("/:id", authenticate, deleteVisitor);

visitorBookRoutes.get("/search", authenticate, searchVisitors);

export default visitorBookRoutes;

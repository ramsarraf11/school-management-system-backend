import { Router } from "express";
import { checkPermission } from "../middlewares/permission.middleware";
import {
  createClass,
  getClasses,
  getClassById,
  updateClass,
  deleteClass,
} from "../controllers/class.controller";
import { authenticate } from "../middlewares/auth.middleware";

const classRoutes = Router();

classRoutes.post("/", authenticate, createClass);
classRoutes.get("/", authenticate, checkPermission("VIEW_CLASS"), getClasses);
classRoutes.get(
  "/:id",
  authenticate,
  checkPermission("VIEW_CLASS"),
  getClassById
);
classRoutes.put(
  "/:id",
  authenticate,
  checkPermission("UPDATE_CLASS"),
  updateClass
);
classRoutes.delete(
  "/:id",
  authenticate,
  checkPermission("DELETE_CLASS"),
  deleteClass
);

export default classRoutes;

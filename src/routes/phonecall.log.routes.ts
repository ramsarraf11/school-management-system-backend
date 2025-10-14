import { Router } from "express";
import {
  createPhonecallLog,
  getAllPhonecallLog,
  updatePhonecallLog,
  deletePhonecallLog,
  searchPhonecallLog,
} from "../controllers/phonecall.log.controller";
import { authenticate } from "../middlewares/auth.middleware";

const phonecallLogtRoutes = Router();

phonecallLogtRoutes.post("/", authenticate, createPhonecallLog);

phonecallLogtRoutes.get("/", authenticate, getAllPhonecallLog);

phonecallLogtRoutes.patch("/:id", authenticate, updatePhonecallLog);

phonecallLogtRoutes.delete("/:id", authenticate, deletePhonecallLog);

phonecallLogtRoutes.get("/search", authenticate, searchPhonecallLog);

export default phonecallLogtRoutes;

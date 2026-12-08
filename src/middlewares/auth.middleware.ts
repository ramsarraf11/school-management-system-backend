// src/middlewares/auth.middleware.ts

import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt.util";
import { getUserById } from "../repositories/user.repository";

export const authenticate = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({ message: "Authorization token missing or malformed" });
      return;
    }

    const token = authHeader.split(" ")[1];
    const decoded = verifyToken(token) as { id: number };

    const user = await getUserById(decoded.id);

    if (!user) {
      res.status(401).json({ message: "User not found" });
      return;
    }
    if (!user.IsActive) {
      res.status(403).json({ message: "User is inactive" });
      return;
    }
    const _user = {
      id: user.Id,
      email: user.Email,
      organizationId: user.OrganizationId,
      roleId: user.RoleId,
      studentId: user.StudentId,
      teacherId: user.TeacherId,
    }

    req.user = _user;
    next();
  } catch (error: any) {
    console.error("[AUTH ERROR]", error?.message || error);
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

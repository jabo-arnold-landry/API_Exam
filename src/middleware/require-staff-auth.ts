import jwt from "jsonwebtoken";
import { RequestHandler } from "express";
import {
  getStaffJwtSecret,
  staffTokenOptions,
} from "../services/staff-auth.service";

export const requireStaffAuth: RequestHandler = (req, res, next) => {
  const authorization = req.get("authorization");
  const match = authorization?.match(/^Bearer\s+([^\s]+)$/i);
  const token = match?.[1];

  if (!token) {
    return res.status(401).json({
      status: "error",
      message: "Staff authentication required",
    });
  }

  try {
    const payload = jwt.verify(
      token,
      getStaffJwtSecret(),
      staffTokenOptions,
    );

    if (
      typeof payload === "string" ||
      !("sub" in payload) ||
      typeof payload.sub !== "string"
    ) {
      return res.status(401).json({
        status: "error",
        message: "Staff authentication required",
      });
    }

    return next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({
        status: "error",
        message: "Staff authentication required",
      });
    }

    return next(error);
  }
};

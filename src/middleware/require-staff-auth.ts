import jwt from "jsonwebtoken";
import { RequestHandler } from "express";
import {
  getStaffJwtSecret,
  staffTokenOptions,
} from "../services/staff-auth.service";
import { prismaInstance } from "../config/prisma";

export const requireStaffAuth: RequestHandler = async (req, res, next) => {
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

    const staff = await prismaInstance.restaurantStaff.findUnique({
      where: { id: payload.sub },
      select: { active: true },
    });
    if (!staff?.active) {
      return res.status(401).json({
        status: "error",
        message: "Staff authentication required",
      });
    }

    res.locals.staffId = payload.sub;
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

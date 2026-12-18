import { Request, Response } from "express";
import {
  StaffEmailConflictError,
  staffAuthService,
} from "../services/staff-auth.service";

type StaffCredentials = {
  email?: unknown;
  password?: unknown;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

class StaffAuthController {
  async signup(
    req: Request<Record<string, string>, unknown, StaffCredentials>,
    res: Response,
  ) {
    const { email, password } = req.body ?? {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !isValidEmail(email.trim()) ||
      password.length < 6 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      return res.status(400).json({
        status: "error",
        message:
          "Provide a valid email and a password with at least 6 characters and at most 72 UTF-8 bytes",
      });
    }

    try {
      const result = await staffAuthService.signup(email, password);
      return res.status(201).json({
        status: "success",
        data: result,
      });
    } catch (error) {
      if (error instanceof StaffEmailConflictError) {
        return res.status(409).json({
          status: "error",
          message: error.message,
        });
      }

      throw error;
    }
  }

  async login(
    req: Request<Record<string, string>, unknown, StaffCredentials>,
    res: Response,
  ) {
    const { email, password } = req.body ?? {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !isValidEmail(email.trim())
    ) {
      return res.status(400).json({
        status: "error",
        message: "Provide a valid email and password",
      });
    }

    const result = await staffAuthService.login(email, password);
    if (!result) {
      return res.status(401).json({
        status: "error",
        message: "Invalid email or password",
      });
    }

    return res.status(200).json({
      status: "success",
      data: result,
    });
  }

  async deactivate(_req: Request, res: Response) {
    const staffId = res.locals.staffId;
    if (typeof staffId !== "string") {
      return res.status(401).json({
        status: "error",
        message: "Staff authentication required",
      });
    }

    const deactivated = await staffAuthService.deactivate(staffId);
    if (!deactivated) {
      return res.status(404).json({
        status: "error",
        message: "Active staff account not found",
      });
    }

    return res.status(200).json({
      status: "success",
      data: { id: staffId, active: false },
    });
  }
}

export const staffAuthController = new StaffAuthController();

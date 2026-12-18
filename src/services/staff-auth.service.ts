import bcrypt from "bcryptjs";
import jwt, { VerifyOptions } from "jsonwebtoken";
import { prismaInstance } from "../config/prisma";

const tokenIssuer = "hospital-api";
const tokenAudience = "restaurant-staff";

export class StaffEmailConflictError extends Error {
  constructor() {
    super("An account with this email already exists");
    this.name = "StaffEmailConflictError";
  }
}

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || Buffer.byteLength(secret) < 32) {
    throw new Error("JWT_SECRET must be set to a secret of at least 32 bytes");
  }

  return secret;
}

function createToken(id: string, email: string) {
  return jwt.sign({ email }, getJwtSecret(), {
    algorithm: "HS256",
    audience: tokenAudience,
    expiresIn: "1h",
    issuer: tokenIssuer,
    subject: id,
  });
}

export class StaffAuthService {
  async signup(email: string, password: string) {
    getJwtSecret();
    const normalizedEmail = email.trim().toLowerCase();
    const passwordHash = await bcrypt.hash(password, 12);

    try {
      const staff = await prismaInstance.restaurantStaff.create({
        data: { email: normalizedEmail, passwordHash },
        select: { id: true, email: true, active: true },
      });

      return {
        staff,
        token: createToken(staff.id, staff.email),
      };
    } catch (error) {
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "P2002"
      ) {
        throw new StaffEmailConflictError();
      }

      throw error;
    }
  }

  async login(email: string, password: string) {
    getJwtSecret();
    const normalizedEmail = email.trim().toLowerCase();
    const staff = await prismaInstance.restaurantStaff.findUnique({
      where: { email: normalizedEmail },
    });

    if (
      !staff ||
      !staff.active ||
      !(await bcrypt.compare(password, staff.passwordHash))
    ) {
      return null;
    }

    return {
      staff: { id: staff.id, email: staff.email, active: staff.active },
      token: createToken(staff.id, staff.email),
    };
  }

  async deactivate(id: string) {
    const result = await prismaInstance.restaurantStaff.updateMany({
      where: { id, active: true },
      data: { active: false },
    });

    return result.count > 0;
  }
}

export const staffAuthService = new StaffAuthService();

export const staffTokenOptions: VerifyOptions = {
  algorithms: ["HS256"],
  audience: tokenAudience,
  issuer: tokenIssuer,
};

export function getStaffJwtSecret() {
  return getJwtSecret();
}

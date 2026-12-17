import { PrismaClient } from "@prisma/client/extension";
import { prismaInstance } from "../config/prisma";

class PatientServices {
  db: PrismaClient;
  constructor() {
    this.db = prismaInstance;
  }

  // async confirmOrder(id);
}

export const patientServices = new PatientServices();

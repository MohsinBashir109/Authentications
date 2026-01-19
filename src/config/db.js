import "dotenv/config";

import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();

export const DbConnected = async () => {
  try {
    await prisma.$connect();
    console.log(" Connected to PostgreSQL with Prisma");
  } catch (error) {
    console.error(" Database connection error:", error);
  }
};

export default prisma;

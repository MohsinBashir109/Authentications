import { Router } from "express";
import { handleEmailVerification } from "../../controllers/AuthControllers/emailverificationController.js";

export const emailVerificationRoutes = Router();
emailVerificationRoutes.post("/email-verification", handleEmailVerification);

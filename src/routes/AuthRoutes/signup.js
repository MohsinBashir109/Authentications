import { Router } from "express";
import { catchAsync } from "../../utils/AsyncConfig/catchAsync.js";
import { handleSignup } from "../../controllers/AuthControllers/signupController.js";

export const signupRoutes = Router();
signupRoutes.post("/signup", catchAsync(handleSignup));

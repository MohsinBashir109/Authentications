import { Router } from "express";
import { catchAsync } from "../../utils/AsyncConfig/catchAsync.js";
import { handleSignin } from "../../controllers/AuthControllers/loginController.js";

export const loginRoutes = Router();
loginRoutes.post("/login", catchAsync(handleSignin));

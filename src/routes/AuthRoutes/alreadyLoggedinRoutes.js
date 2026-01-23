import { Router } from "express";
import { alreadyLoggedIn } from "../../controllers/AuthControllers/alreadyLoggedinController.js";

export const alreadyLoggedinRoutes = Router();

alreadyLoggedinRoutes.get("/user-logged-in", alreadyLoggedIn);

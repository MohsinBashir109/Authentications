import { Router } from "express";
import { catchAsync } from "../../utils/AsyncConfig/catchAsync.js";
import { handleRefresh } from "../../controllers/AuthControllers/refresController.js";

export const refreshRoutes = Router();
refreshRoutes.post("/refresh", catchAsync(handleRefresh));

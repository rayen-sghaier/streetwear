import { Router } from "express";
import { loginAdmin, getAdminProfile } from "../controllers/authController";
import { requireAdmin } from "../middleware/auth";
import { asyncHandler } from "../utils/asyncHandler";

export const authRouter = Router();

authRouter.post("/login", asyncHandler(loginAdmin));
authRouter.get("/me", requireAdmin, getAdminProfile);

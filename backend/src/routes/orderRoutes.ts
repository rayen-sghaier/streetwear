import { Router } from "express";
import {
  createOrder,
  getOrders,
  updateOrderStatus
} from "../controllers/orderController";
import { requireAdmin } from "../middleware/auth";
import { asyncHandler } from "../utils/asyncHandler";

export const orderRouter = Router();

orderRouter.post("/", asyncHandler(createOrder));
orderRouter.get("/", requireAdmin, asyncHandler(getOrders));
orderRouter.patch("/:id/status", requireAdmin, asyncHandler(updateOrderStatus));

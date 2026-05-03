import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getProduct,
  getProducts,
  updateProduct
} from "../controllers/productController";
import { requireAdmin } from "../middleware/auth";
import { uploadProductImages } from "../middleware/upload";
import { asyncHandler } from "../utils/asyncHandler";

export const productRouter = Router();

productRouter.get("/", asyncHandler(getProducts));
productRouter.get("/:idOrSlug", asyncHandler(getProduct));

productRouter.post(
  "/",
  requireAdmin,
  uploadProductImages.array("images", 8),
  asyncHandler(createProduct)
);

productRouter.put(
  "/:id",
  requireAdmin,
  uploadProductImages.array("images", 8),
  asyncHandler(updateProduct)
);

productRouter.delete("/:id", requireAdmin, asyncHandler(deleteProduct));

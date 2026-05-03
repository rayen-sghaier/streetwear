import { z } from "zod";
import { productCategories, stockStatuses } from "../models/Product";

const arrayFromField = z.preprocess((value) => {
  if (Array.isArray(value)) {
    return value;
  }

  if (typeof value !== "string") {
    return [];
  }

  const trimmed = value.trim();

  if (!trimmed) {
    return [];
  }

  if (trimmed.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmed);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  return trimmed.split(",").map((item) => item.trim());
}, z.array(z.string()).transform((items) => items.filter(Boolean)));

const booleanFromField = z.preprocess((value) => {
  if (typeof value === "boolean") {
    return value;
  }

  if (typeof value === "string") {
    return ["true", "1", "yes", "on"].includes(value.toLowerCase());
  }

  return false;
}, z.boolean());

export const productInputSchema = z.object({
  name: z.string().trim().min(2).max(120),
  price: z.coerce.number().min(0),
  description: z.string().trim().min(1).max(1200),
  category: z.enum(productCategories),
  sizes: arrayFromField.default([]),
  colors: arrayFromField.default([]),
  stockStatus: z.enum(stockStatuses).default("In Stock"),
  isNewDrop: booleanFromField.default(false),
  isFeatured: booleanFromField.default(false),
  existingImages: arrayFromField.default([])
});

export const productQuerySchema = z.object({
  category: z.enum(productCategories).optional(),
  size: z.string().optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  newArrivals: z.enum(["true", "false"]).optional(),
  featured: z.enum(["true", "false"]).optional(),
  search: z.string().trim().optional()
});

import { z } from "zod";
import { orderStatuses } from "../models/Order";

export const orderInputSchema = z.object({
  productId: z.string().trim().min(1).optional(),
  productSlug: z.string().trim().min(1).optional(),
  size: z.string().trim().min(1, "Choose a size."),
  color: z.string().trim().min(1, "Choose a color."),
  customerName: z.string().trim().min(2, "Customer name is required.").max(120),
  customerPhone: z
    .string()
    .trim()
    .min(6, "Phone number is required.")
    .max(40),
  city: z.string().trim().max(120).optional().default(""),
  note: z.string().trim().max(800).optional().default(""),
  sourceUrl: z.string().trim().max(500).optional().default("")
});

export const orderStatusSchema = z.object({
  status: z.enum(orderStatuses)
});

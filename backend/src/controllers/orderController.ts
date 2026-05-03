import mongoose from "mongoose";
import { Request, Response } from "express";
import { Order } from "../models/Order";
import { Product } from "../models/Product";
import { notifyNewOrder } from "../services/notificationService";
import { orderInputSchema, orderStatusSchema } from "../validators/orderValidator";

function getProductQuery(productId?: string, productSlug?: string) {
  if (productId && mongoose.Types.ObjectId.isValid(productId)) {
    return { _id: productId };
  }

  if (productSlug) {
    return { slug: productSlug };
  }

  return null;
}

export async function createOrder(req: Request, res: Response) {
  const input = orderInputSchema.parse(req.body);
  const productQuery = getProductQuery(input.productId, input.productSlug);

  if (!productQuery) {
    return res.status(400).json({ message: "Product is required." });
  }

  const product = await Product.findOne(productQuery);

  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  if (product.stockStatus === "Sold Out") {
    return res.status(409).json({ message: "This product is sold out." });
  }

  const order = await Order.create({
    product: product._id,
    productName: product.name,
    productSlug: product.slug,
    productImage: product.images[0],
    price: product.price,
    size: input.size,
    color: input.color,
    customerName: input.customerName,
    customerPhone: input.customerPhone,
    city: input.city,
    note: input.note,
    sourceUrl: input.sourceUrl,
    status: "New"
  });

  const notification = await notifyNewOrder(order);
  order.notificationSent = notification.sent;
  order.notificationError = notification.error;
  await order.save();

  return res.status(201).json({
    message: "Order created.",
    order
  });
}

export async function getOrders(_req: Request, res: Response) {
  const orders = await Order.find().sort({ createdAt: -1 });
  return res.json({ count: orders.length, orders });
}

export async function updateOrderStatus(req: Request, res: Response) {
  const { status } = orderStatusSchema.parse(req.body);
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  if (!order) {
    return res.status(404).json({ message: "Order not found." });
  }

  return res.json({ order });
}

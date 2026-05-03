import mongoose, { Document, Schema, Types } from "mongoose";

export const orderStatuses = ["New", "Contacted", "Confirmed", "Cancelled"] as const;

export type OrderStatus = (typeof orderStatuses)[number];

export interface IOrder extends Document {
  product?: Types.ObjectId;
  productName: string;
  productSlug: string;
  productImage?: string;
  price: number;
  size: string;
  color: string;
  customerName: string;
  customerPhone: string;
  city?: string;
  note?: string;
  sourceUrl?: string;
  status: OrderStatus;
  notificationSent: boolean;
  notificationError?: string;
  createdAt: Date;
  updatedAt: Date;
}

const orderSchema = new Schema<IOrder>(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: "Product"
    },
    productName: {
      type: String,
      required: true,
      trim: true
    },
    productSlug: {
      type: String,
      required: true,
      trim: true
    },
    productImage: {
      type: String,
      trim: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    size: {
      type: String,
      required: true,
      trim: true
    },
    color: {
      type: String,
      required: true,
      trim: true
    },
    customerName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    customerPhone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 40
    },
    city: {
      type: String,
      trim: true,
      maxlength: 120
    },
    note: {
      type: String,
      trim: true,
      maxlength: 800
    },
    sourceUrl: {
      type: String,
      trim: true,
      maxlength: 500
    },
    status: {
      type: String,
      enum: orderStatuses,
      default: "New"
    },
    notificationSent: {
      type: Boolean,
      default: false
    },
    notificationError: {
      type: String,
      trim: true,
      maxlength: 500
    }
  },
  {
    timestamps: true
  }
);

orderSchema.index({ status: 1, createdAt: -1 });
orderSchema.index({ customerPhone: 1 });
orderSchema.index({ productSlug: 1 });

export const Order = mongoose.model<IOrder>("Order", orderSchema);

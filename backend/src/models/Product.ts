import mongoose, { Document, Schema } from "mongoose";

export const productCategories = [
  "Hoodies",
  "T-Shirts",
  "Pants",
  "Jackets",
  "Accessories"
] as const;

export const stockStatuses = ["In Stock", "Low Stock", "Sold Out"] as const;

export type ProductCategory = (typeof productCategories)[number];
export type StockStatus = (typeof stockStatuses)[number];

export interface IProduct extends Document {
  name: string;
  slug: string;
  price: number;
  description: string;
  category: ProductCategory;
  sizes: string[];
  colors: string[];
  stockStatus: StockStatus;
  isNewDrop: boolean;
  isFeatured: boolean;
  images: string[];
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1200
    },
    category: {
      type: String,
      enum: productCategories,
      required: true
    },
    sizes: {
      type: [String],
      default: []
    },
    colors: {
      type: [String],
      default: []
    },
    stockStatus: {
      type: String,
      enum: stockStatuses,
      default: "In Stock"
    },
    isNewDrop: {
      type: Boolean,
      default: false
    },
    isFeatured: {
      type: Boolean,
      default: false
    },
    images: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

productSchema.index({ category: 1, isNewDrop: 1, isFeatured: 1 });
productSchema.index({ name: "text", description: "text", category: "text" });

export const Product = mongoose.model<IProduct>("Product", productSchema);

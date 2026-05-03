import { Request, Response } from "express";
import mongoose, { FilterQuery } from "mongoose";
import { isDatabaseConnected } from "../config/db";
import { Product, IProduct } from "../models/Product";
import { jsonProductStore } from "../repositories/jsonProductStore";
import { createUniqueSlug } from "../utils/slug";
import {
  productInputSchema,
  productQuerySchema
} from "../validators/productValidator";

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function getUploadedImagePaths(req: Request) {
  const files = req.files as Express.Multer.File[] | undefined;
  return (files ?? []).map((file) => `/uploads/products/${file.filename}`);
}

function getIdOrSlugQuery(idOrSlug: string) {
  if (mongoose.Types.ObjectId.isValid(idOrSlug)) {
    return { _id: idOrSlug };
  }

  return { slug: idOrSlug };
}

export async function getProducts(req: Request, res: Response) {
  const filters = productQuerySchema.parse(req.query);

  if (!isDatabaseConnected()) {
    const products = await jsonProductStore.list(filters);
    return res.json({ count: products.length, products });
  }

  const query: FilterQuery<IProduct> = {};

  if (filters.category) {
    query.category = filters.category;
  }

  if (filters.size) {
    query.sizes = filters.size;
  }

  if (filters.newArrivals === "true") {
    query.isNewDrop = true;
  }

  if (filters.featured === "true") {
    query.isFeatured = true;
  }

  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    query.price = {};

    if (filters.minPrice !== undefined) {
      query.price.$gte = filters.minPrice;
    }

    if (filters.maxPrice !== undefined) {
      query.price.$lte = filters.maxPrice;
    }
  }

  if (filters.search) {
    const searchRegex = new RegExp(escapeRegex(filters.search), "i");
    query.$or = [
      { name: searchRegex },
      { description: searchRegex },
      { category: searchRegex }
    ];
  }

  const products = await Product.find(query).sort({
    isNewDrop: -1,
    isFeatured: -1,
    createdAt: -1
  });

  return res.json({ count: products.length, products });
}

export async function getProduct(req: Request, res: Response) {
  if (!isDatabaseConnected()) {
    const product = await jsonProductStore.findByIdOrSlug(req.params.idOrSlug);

    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }

    return res.json({ product });
  }

  const product = await Product.findOne(getIdOrSlugQuery(req.params.idOrSlug));

  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  return res.json({ product });
}

export async function createProduct(req: Request, res: Response) {
  const input = productInputSchema.parse(req.body);
  const uploadedImages = getUploadedImagePaths(req);

  if (!isDatabaseConnected()) {
    const product = await jsonProductStore.create({
      name: input.name,
      price: input.price,
      description: input.description,
      category: input.category,
      sizes: input.sizes,
      colors: input.colors,
      stockStatus: input.stockStatus,
      isNewDrop: input.isNewDrop,
      isFeatured: input.isFeatured,
      images: [...input.existingImages, ...uploadedImages]
    });

    return res.status(201).json({ product });
  }

  const slug = await createUniqueSlug(input.name);

  const product = await Product.create({
    name: input.name,
    slug,
    price: input.price,
    description: input.description,
    category: input.category,
    sizes: input.sizes,
    colors: input.colors,
    stockStatus: input.stockStatus,
    isNewDrop: input.isNewDrop,
    isFeatured: input.isFeatured,
    images: [...input.existingImages, ...uploadedImages]
  });

  return res.status(201).json({ product });
}

export async function updateProduct(req: Request, res: Response) {
  if (!isDatabaseConnected()) {
    const input = productInputSchema.parse(req.body);
    const uploadedImages = getUploadedImagePaths(req);
    const product = await jsonProductStore.update(req.params.id, {
      name: input.name,
      price: input.price,
      description: input.description,
      category: input.category,
      sizes: input.sizes,
      colors: input.colors,
      stockStatus: input.stockStatus,
      isNewDrop: input.isNewDrop,
      isFeatured: input.isFeatured,
      images: [...input.existingImages, ...uploadedImages]
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }

    return res.json({ product });
  }

  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  const input = productInputSchema.parse(req.body);
  const uploadedImages = getUploadedImagePaths(req);
  const slug =
    product.name === input.name
      ? product.slug
      : await createUniqueSlug(input.name, product._id.toString());

  product.set({
    name: input.name,
    slug,
    price: input.price,
    description: input.description,
    category: input.category,
    sizes: input.sizes,
    colors: input.colors,
    stockStatus: input.stockStatus,
    isNewDrop: input.isNewDrop,
    isFeatured: input.isFeatured,
    images: [...input.existingImages, ...uploadedImages]
  });

  await product.save();

  return res.json({ product });
}

export async function deleteProduct(req: Request, res: Response) {
  if (!isDatabaseConnected()) {
    const product = await jsonProductStore.delete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }

    return res.json({ message: "Product deleted.", product });
  }

  const product = await Product.findByIdAndDelete(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  return res.json({ message: "Product deleted.", product });
}

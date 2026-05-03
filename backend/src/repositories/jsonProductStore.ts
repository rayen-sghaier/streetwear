import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import slugify from "slugify";
import { initialProducts } from "../data/seedProducts";
import { ProductCategory, StockStatus } from "../models/Product";

export type JsonProduct = {
  _id: string;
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
  createdAt: string;
  updatedAt: string;
};

export type JsonProductInput = Omit<
  JsonProduct,
  "_id" | "slug" | "createdAt" | "updatedAt"
>;

type ProductFilters = {
  category?: ProductCategory;
  size?: string;
  minPrice?: number;
  maxPrice?: number;
  newArrivals?: "true" | "false";
  featured?: "true" | "false";
  search?: string;
};

const dataDirectory = path.resolve(process.cwd(), "data");
const productsFile = path.join(dataDirectory, "products.json");

function now() {
  return new Date().toISOString();
}

function normalizeSlug(name: string) {
  return (
    slugify(name, {
      lower: true,
      strict: true,
      trim: true
    }) || "dropzone-product"
  );
}

async function ensureDataFile() {
  await fs.mkdir(dataDirectory, { recursive: true });

  try {
    await fs.access(productsFile);
  } catch {
    const timestamp = now();
    const seededProducts = initialProducts.map((product) => ({
      _id: randomUUID(),
      ...product,
      createdAt: timestamp,
      updatedAt: timestamp
    }));
    await fs.writeFile(productsFile, JSON.stringify(seededProducts, null, 2));
  }
}

async function readProducts() {
  await ensureDataFile();
  const raw = await fs.readFile(productsFile, "utf-8");
  return JSON.parse(raw) as JsonProduct[];
}

async function writeProducts(products: JsonProduct[]) {
  await fs.writeFile(productsFile, JSON.stringify(products, null, 2));
}

function createUniqueSlug(name: string, products: JsonProduct[], currentId?: string) {
  const baseSlug = normalizeSlug(name);
  let slug = baseSlug;
  let suffix = 1;

  while (
    products.some((product) => product.slug === slug && product._id !== currentId)
  ) {
    suffix += 1;
    slug = `${baseSlug}-${suffix}`;
  }

  return slug;
}

function applyFilters(products: JsonProduct[], filters: ProductFilters) {
  const search = filters.search?.trim().toLowerCase();

  return products
    .filter((product) => {
      if (filters.category && product.category !== filters.category) {
        return false;
      }

      if (filters.size && !product.sizes.includes(filters.size)) {
        return false;
      }

      if (filters.newArrivals === "true" && !product.isNewDrop) {
        return false;
      }

      if (filters.featured === "true" && !product.isFeatured) {
        return false;
      }

      if (filters.minPrice !== undefined && product.price < filters.minPrice) {
        return false;
      }

      if (filters.maxPrice !== undefined && product.price > filters.maxPrice) {
        return false;
      }

      if (
        search &&
        !`${product.name} ${product.description} ${product.category}`
          .toLowerCase()
          .includes(search)
      ) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      if (Number(b.isNewDrop) !== Number(a.isNewDrop)) {
        return Number(b.isNewDrop) - Number(a.isNewDrop);
      }

      if (Number(b.isFeatured) !== Number(a.isFeatured)) {
        return Number(b.isFeatured) - Number(a.isFeatured);
      }

      return b.createdAt.localeCompare(a.createdAt);
    });
}

export const jsonProductStore = {
  async list(filters: ProductFilters) {
    return applyFilters(await readProducts(), filters);
  },

  async findByIdOrSlug(idOrSlug: string) {
    const products = await readProducts();
    return (
      products.find(
        (product) => product._id === idOrSlug || product.slug === idOrSlug
      ) ?? null
    );
  },

  async create(input: JsonProductInput) {
    const products = await readProducts();
    const timestamp = now();
    const product: JsonProduct = {
      _id: randomUUID(),
      slug: createUniqueSlug(input.name, products),
      ...input,
      createdAt: timestamp,
      updatedAt: timestamp
    };
    products.push(product);
    await writeProducts(products);
    return product;
  },

  async update(id: string, input: JsonProductInput) {
    const products = await readProducts();
    const index = products.findIndex((product) => product._id === id);

    if (index === -1) {
      return null;
    }

    const previous = products[index];
    const product: JsonProduct = {
      ...previous,
      ...input,
      slug:
        previous.name === input.name
          ? previous.slug
          : createUniqueSlug(input.name, products, id),
      updatedAt: now()
    };
    products[index] = product;
    await writeProducts(products);
    return product;
  },

  async delete(id: string) {
    const products = await readProducts();
    const product = products.find((item) => item._id === id);

    if (!product) {
      return null;
    }

    await writeProducts(products.filter((item) => item._id !== id));
    return product;
  }
};

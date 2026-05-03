import { fallbackProducts } from "@/data/fallbackProducts";
import { Product, ProductFilters } from "@/types/product";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export function resolveImageUrl(src?: string) {
  if (!src) {
    return "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85";
  }

  if (src.startsWith("http") || src.startsWith("data:") || src.startsWith("blob:")) {
    return src;
  }

  try {
    const apiOrigin = new URL(API_URL).origin;
    return `${apiOrigin}${src}`;
  } catch {
    return src;
  }
}

function matchesFallbackFilters(product: Product, filters: ProductFilters) {
  const search = filters.search?.toLowerCase().trim();

  if (filters.category && filters.category !== "All" && product.category !== filters.category) {
    return false;
  }

  if (filters.size && !product.sizes.includes(filters.size)) {
    return false;
  }

  if (filters.minPrice !== undefined && product.price < filters.minPrice) {
    return false;
  }

  if (filters.maxPrice !== undefined && product.price > filters.maxPrice) {
    return false;
  }

  if (filters.newArrivals && !product.isNewDrop) {
    return false;
  }

  if (filters.featured && !product.isFeatured) {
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
}

function buildProductQuery(filters: ProductFilters) {
  const params = new URLSearchParams();

  if (filters.category && filters.category !== "All") {
    params.set("category", filters.category);
  }

  if (filters.size) {
    params.set("size", filters.size);
  }

  if (filters.minPrice !== undefined) {
    params.set("minPrice", String(filters.minPrice));
  }

  if (filters.maxPrice !== undefined) {
    params.set("maxPrice", String(filters.maxPrice));
  }

  if (filters.newArrivals) {
    params.set("newArrivals", "true");
  }

  if (filters.featured) {
    params.set("featured", "true");
  }

  if (filters.search) {
    params.set("search", filters.search);
  }

  return params.toString();
}

async function fetchWithTimeout(
  input: RequestInfo | URL,
  init: RequestInit = {},
  timeoutMs = 1200
) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(input, {
      ...init,
      signal: controller.signal
    });
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function fetchProducts(filters: ProductFilters = {}) {
  const query = buildProductQuery(filters);

  try {
    const response = await fetchWithTimeout(`${API_URL}/products${query ? `?${query}` : ""}`, {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = (await response.json()) as { products: Product[] };
    return data.products;
  } catch {
    return fallbackProducts.filter((product) =>
      matchesFallbackFilters(product, filters)
    );
  }
}

export async function fetchProduct(idOrSlug: string) {
  try {
    const response = await fetchWithTimeout(`${API_URL}/products/${idOrSlug}`, {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("Failed to fetch product");
    }

    const data = (await response.json()) as { product: Product };
    return data.product;
  } catch {
    return (
      fallbackProducts.find(
        (product) => product.slug === idOrSlug || product._id === idOrSlug
      ) ?? null
    );
  }
}

export function buildProductUrl(product: Product) {
  return `${SITE_URL}/product/${product.slug}`;
}

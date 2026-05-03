"use client";

import {
  BellRing,
  CheckCircle2,
  ImagePlus,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Trash2
} from "lucide-react";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ADMIN_TOKEN_KEY } from "@/components/AdminLoginForm";
import { API_URL, resolveImageUrl } from "@/lib/api";
import {
  categories,
  Product,
  ProductCategory,
  StockStatus
} from "@/types/product";
import { Order, OrderStatus, orderStatuses } from "@/types/order";

const stockStatuses: StockStatus[] = ["In Stock", "Low Stock", "Sold Out"];

type ApiErrorResponse = {
  message?: string;
  errors?: {
    fieldErrors?: Record<string, string[] | undefined>;
    formErrors?: string[];
  };
};

function getApiErrorMessage(data: ApiErrorResponse, fallback: string) {
  const fieldErrors = data.errors?.fieldErrors;

  if (fieldErrors) {
    const firstFieldError = Object.entries(fieldErrors).find(
      ([, messages]) => messages?.length
    );

    if (firstFieldError?.[1]?.[0]) {
      return `${firstFieldError[0]}: ${firstFieldError[1][0]}`;
    }
  }

  if (data.errors?.formErrors?.[0]) {
    return data.errors.formErrors[0];
  }

  return data.message || fallback;
}

type ProductFormState = {
  name: string;
  price: string;
  description: string;
  category: ProductCategory;
  sizes: string;
  colors: string;
  stockStatus: StockStatus;
  isNewDrop: boolean;
  isFeatured: boolean;
};

const emptyForm: ProductFormState = {
  name: "",
  price: "",
  description: "",
  category: "Hoodies",
  sizes: "S, M, L, XL",
  colors: "Black",
  stockStatus: "In Stock",
  isNewDrop: false,
  isFeatured: false
};

export function AdminDashboardClient() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [form, setForm] = useState<ProductFormState>(emptyForm);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [files, setFiles] = useState<FileList | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const getToken = useCallback(() => {
    return typeof window === "undefined"
      ? null
      : localStorage.getItem(ADMIN_TOKEN_KEY);
  }, []);

  const loadProducts = useCallback(async () => {
    const response = await fetch(`${API_URL}/products`, {
      cache: "no-store"
    });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          getApiErrorMessage(data, "Unable to load products.")
        );
      }

    setProducts(data.products);
  }, []);

  const loadOrders = useCallback(async () => {
    const token = getToken();

    if (!token) {
      return;
    }

    const response = await fetch(`${API_URL}/orders`, {
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(getApiErrorMessage(data, "Unable to load orders."));
    }

    setOrders(data.orders);
  }, [getToken]);

  useEffect(() => {
    async function boot() {
      const token = getToken();

      if (!token) {
        router.replace("/admin/login");
        return;
      }

      try {
        const profileResponse = await fetch(`${API_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (!profileResponse.ok) {
          throw new Error("Session expired.");
        }

        await loadProducts();
        await loadOrders();
      } catch {
        localStorage.removeItem(ADMIN_TOKEN_KEY);
        router.replace("/admin/login");
      } finally {
        setLoading(false);
      }
    }

    void boot();
  }, [getToken, loadOrders, loadProducts, router]);

  function updateForm<K extends keyof ProductFormState>(
    key: K,
    value: ProductFormState[K]
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingProduct(null);
    setFiles(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function startEditing(product: Product) {
    setEditingProduct(product);
    setForm({
      name: product.name,
      price: String(product.price),
      description: product.description,
      category: product.category,
      sizes: product.sizes.join(", "),
      colors: product.colors.join(", "),
      stockStatus: product.stockStatus,
      isNewDrop: product.isNewDrop,
      isFeatured: product.isFeatured
    });
    setFiles(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    const token = getToken();

    if (!token) {
      router.replace("/admin/login");
      return;
    }

    try {
      const payload = new FormData();
      payload.append("name", form.name);
      payload.append("price", form.price);
      payload.append("description", form.description);
      payload.append("category", form.category);
      payload.append("sizes", form.sizes);
      payload.append("colors", form.colors);
      payload.append("stockStatus", form.stockStatus);
      payload.append("isNewDrop", String(form.isNewDrop));
      payload.append("isFeatured", String(form.isFeatured));

      if (editingProduct) {
        payload.append("existingImages", JSON.stringify(editingProduct.images));
      }

      Array.from(files ?? []).forEach((file) => {
        payload.append("images", file);
      });

      const endpoint = editingProduct
        ? `${API_URL}/products/${editingProduct._id}`
        : `${API_URL}/products`;
      const response = await fetch(endpoint, {
        method: editingProduct ? "PUT" : "POST",
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: payload
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          getApiErrorMessage(data, "Unable to save product.")
        );
      }

      await loadProducts();
      setMessage(editingProduct ? "Product updated." : "Product added.");
      resetForm();
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Unable to save product."
      );
    } finally {
      setSaving(false);
    }
  }

  async function deleteProduct(product: Product) {
    const token = getToken();

    if (!token) {
      router.replace("/admin/login");
      return;
    }

    const confirmed = window.confirm(`Delete ${product.name}?`);

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/products/${product._id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          getApiErrorMessage(data, "Unable to delete product.")
        );
      }

      await loadProducts();
      setMessage("Product deleted.");
      if (editingProduct?._id === product._id) {
        resetForm();
      }
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Unable to delete product."
      );
    }
  }

  async function updateOrderStatus(orderId: string, status: OrderStatus) {
    const token = getToken();

    if (!token) {
      router.replace("/admin/login");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/orders/${orderId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(getApiErrorMessage(data, "Unable to update order."));
      }

      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          order._id === orderId ? data.order : order
        )
      );
      setMessage("Order status updated.");
      setError("");
    } catch (orderError) {
      setError(
        orderError instanceof Error
          ? orderError.message
          : "Unable to update order."
      );
    }
  }

  function logout() {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    router.push("/admin/login");
  }

  if (loading) {
    return (
      <section className="grid min-h-screen place-items-center bg-ink px-4">
        <p className="font-display text-5xl uppercase text-bone">Loading</p>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-ink px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-black uppercase text-acid">Admin</p>
            <h1 className="mt-2 font-display text-6xl uppercase leading-none text-bone sm:text-8xl">
              Dashboard
            </h1>
          </div>
          <button
            type="button"
            onClick={logout}
            className="inline-flex h-12 items-center justify-center gap-2 border border-bone/15 px-4 text-sm font-black uppercase text-bone/75 transition hover:border-ember hover:text-ember"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>

        {(message || error) && (
          <div
            className={`mb-6 flex items-center gap-2 border px-4 py-3 text-sm font-bold ${
              error
                ? "border-ember/50 bg-ember/10 text-ember"
                : "border-acid/50 bg-acid/10 text-acid"
            }`}
          >
            {!error && <CheckCircle2 size={17} />}
            {error || message}
          </div>
        )}

        <section className="mb-8 border border-bone/10 bg-asphalt">
          <div className="flex flex-col gap-4 border-b border-bone/10 p-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-black uppercase text-acid">
                <BellRing size={16} />
                Orders
              </p>
              <h2 className="mt-1 text-2xl font-black uppercase text-bone">
                Incoming orders
              </h2>
            </div>
            <button
              type="button"
              onClick={() => void loadOrders()}
              className="inline-flex h-11 items-center justify-center gap-2 border border-bone/15 px-4 text-xs font-black uppercase text-bone/75 transition hover:border-acid hover:text-acid"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {orders.length ? (
            <div className="divide-y divide-bone/10">
              {orders.map((order) => (
                <div
                  key={order._id}
                  className="grid gap-4 p-5 lg:grid-cols-[1.2fr_0.9fr_0.8fr_10rem] lg:items-center"
                >
                  <div>
                    <p className="text-base font-black uppercase text-bone">
                      {order.productName}
                    </p>
                    <p className="mt-1 text-xs font-black uppercase text-bone/45">
                      ${order.price} / {order.size} / {order.color}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-black text-bone">
                      {order.customerName}
                    </p>
                    <p className="mt-1 text-sm text-bone/60">
                      {order.customerPhone}
                    </p>
                    {order.city && (
                      <p className="mt-1 text-xs font-bold uppercase text-bone/40">
                        {order.city}
                      </p>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase text-bone/45">
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                    <p
                      className={`mt-2 text-xs font-black uppercase ${
                        order.notificationSent ? "text-acid" : "text-ember"
                      }`}
                    >
                      {order.notificationSent ? "Phone notified" : "Saved only"}
                    </p>
                  </div>
                  <select
                    value={order.status}
                    onChange={(event) =>
                      void updateOrderStatus(
                        order._id,
                        event.target.value as OrderStatus
                      )
                    }
                    className="h-11 border border-bone/10 bg-ink px-3 text-sm font-bold text-bone outline-none focus:border-acid"
                  >
                    {orderStatuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                  {order.note && (
                    <p className="text-sm text-bone/55 lg:col-span-4">
                      Note: {order.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="p-5 text-sm font-bold text-bone/55">
              No orders yet.
            </div>
          )}
        </section>

        <div className="grid gap-8 lg:grid-cols-[25rem_1fr]">
          <form
            onSubmit={handleSubmit}
            className="h-max border border-bone/10 bg-asphalt p-5 lg:sticky lg:top-28"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-black uppercase text-bone">
                {editingProduct ? "Edit product" : "Add product"}
              </h2>
              {editingProduct && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs font-black uppercase text-bone/55 transition hover:text-acid"
                >
                  New
                </button>
              )}
            </div>

            <div className="space-y-4">
              <label className="block">
                <span className="text-xs font-black uppercase text-bone/55">
                  Product name
                </span>
                <input
                  value={form.name}
                  onChange={(event) => updateForm("name", event.target.value)}
                  required
                  className="mt-2 h-11 w-full border border-bone/10 bg-ink px-3 text-sm text-bone outline-none focus:border-acid"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-black uppercase text-bone/55">
                    Price
                  </span>
                  <input
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={(event) => updateForm("price", event.target.value)}
                    required
                    className="mt-2 h-11 w-full border border-bone/10 bg-ink px-3 text-sm text-bone outline-none focus:border-acid"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-black uppercase text-bone/55">
                    Category
                  </span>
                  <select
                    value={form.category}
                    onChange={(event) =>
                      updateForm("category", event.target.value as ProductCategory)
                    }
                    className="mt-2 h-11 w-full border border-bone/10 bg-ink px-3 text-sm text-bone outline-none focus:border-acid"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="text-xs font-black uppercase text-bone/55">
                  Description
                </span>
                <textarea
                  value={form.description}
                  onChange={(event) =>
                    updateForm("description", event.target.value)
                  }
                  required
                  rows={5}
                  className="mt-2 w-full resize-none border border-bone/10 bg-ink px-3 py-3 text-sm text-bone outline-none focus:border-acid"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-black uppercase text-bone/55">
                    Sizes
                  </span>
                  <input
                    value={form.sizes}
                    onChange={(event) => updateForm("sizes", event.target.value)}
                    className="mt-2 h-11 w-full border border-bone/10 bg-ink px-3 text-sm text-bone outline-none focus:border-acid"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-black uppercase text-bone/55">
                    Colors
                  </span>
                  <input
                    value={form.colors}
                    onChange={(event) => updateForm("colors", event.target.value)}
                    className="mt-2 h-11 w-full border border-bone/10 bg-ink px-3 text-sm text-bone outline-none focus:border-acid"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-xs font-black uppercase text-bone/55">
                  Stock
                </span>
                <select
                  value={form.stockStatus}
                  onChange={(event) =>
                    updateForm("stockStatus", event.target.value as StockStatus)
                  }
                  className="mt-2 h-11 w-full border border-bone/10 bg-ink px-3 text-sm text-bone outline-none focus:border-acid"
                >
                  {stockStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="flex items-center justify-between border border-bone/10 bg-ink px-3 py-3 text-sm font-black uppercase text-bone">
                  New drop
                  <input
                    type="checkbox"
                    checked={form.isNewDrop}
                    onChange={(event) =>
                      updateForm("isNewDrop", event.target.checked)
                    }
                    className="h-5 w-5 accent-acid"
                  />
                </label>
                <label className="flex items-center justify-between border border-bone/10 bg-ink px-3 py-3 text-sm font-black uppercase text-bone">
                  Featured
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(event) =>
                      updateForm("isFeatured", event.target.checked)
                    }
                    className="h-5 w-5 accent-acid"
                  />
                </label>
              </div>

              <label className="block border border-dashed border-bone/20 bg-ink p-4">
                <span className="inline-flex items-center gap-2 text-xs font-black uppercase text-bone/70">
                  <ImagePlus size={16} />
                  Upload images
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(event) => setFiles(event.target.files)}
                  className="mt-3 block w-full text-sm text-bone/60 file:mr-4 file:border-0 file:bg-acid file:px-4 file:py-2 file:text-sm file:font-black file:uppercase file:text-ink"
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 bg-acid px-5 text-sm font-black uppercase text-ink transition hover:bg-volt disabled:cursor-not-allowed disabled:opacity-60"
            >
              {editingProduct ? <Save size={17} /> : <Plus size={17} />}
              {saving ? "Saving" : editingProduct ? "Save changes" : "Add product"}
            </button>
          </form>

          <div>
            <div className="mb-4 flex items-center justify-between border-y border-bone/10 py-4">
              <h2 className="text-sm font-black uppercase text-bone/70">
                Products
              </h2>
              <span className="text-xs font-black uppercase text-acid">
                {products.length} total
              </span>
            </div>

            <div className="overflow-hidden border border-bone/10">
              <div className="hidden grid-cols-[5rem_1fr_7rem_7rem_8rem] bg-concrete px-4 py-3 text-xs font-black uppercase text-bone/52 md:grid">
                <span>Image</span>
                <span>Name</span>
                <span>Price</span>
                <span>Stock</span>
                <span>Actions</span>
              </div>
              <div className="divide-y divide-bone/10">
                {products.map((product) => (
                  <div
                    key={product._id}
                    className="grid gap-4 bg-asphalt p-4 md:grid-cols-[5rem_1fr_7rem_7rem_8rem] md:items-center"
                  >
                    <img
                      src={resolveImageUrl(product.images[0])}
                      alt={product.name}
                      className="h-20 w-20 object-cover"
                    />
                    <div>
                      <p className="text-base font-black uppercase text-bone">
                        {product.name}
                      </p>
                      <p className="mt-1 text-xs font-black uppercase text-bone/45">
                        {product.category} / {product.sizes.join(", ")}
                      </p>
                    </div>
                    <p className="font-black text-acid">${product.price}</p>
                    <p className="text-sm font-bold text-bone/70">
                      {product.stockStatus}
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => startEditing(product)}
                        className="grid h-10 w-10 place-items-center border border-bone/15 text-bone transition hover:border-acid hover:text-acid"
                        aria-label={`Edit ${product.name}`}
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => void deleteProduct(product)}
                        className="grid h-10 w-10 place-items-center border border-bone/15 text-bone transition hover:border-ember hover:text-ember"
                        aria-label={`Delete ${product.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

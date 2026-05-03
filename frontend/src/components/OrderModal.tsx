"use client";

import { FormEvent, useMemo, useState } from "react";
import { CheckCircle2, Loader2, PackageCheck, X } from "lucide-react";
import { API_URL } from "@/lib/api";
import { Product } from "@/types/product";

type OrderModalProps = {
  product: Product;
  open: boolean;
  onClose: () => void;
  initialSize?: string;
  initialColor?: string;
};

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
      return firstFieldError[1][0];
    }
  }

  return data.errors?.formErrors?.[0] || data.message || fallback;
}

export function OrderModal({
  product,
  open,
  onClose,
  initialSize,
  initialColor
}: OrderModalProps) {
  const [size, setSize] = useState(initialSize || product.sizes[0] || "");
  const [color, setColor] = useState(initialColor || product.colors[0] || "");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [city, setCity] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const sourceUrl = useMemo(() => {
    if (typeof window === "undefined") {
      return "";
    }

    return `${window.location.origin}/product/${product.slug}`;
  }, [product.slug]);

  if (!open) {
    return null;
  }

  async function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          productId: product._id,
          productSlug: product.slug,
          size,
          color,
          customerName,
          customerPhone,
          city,
          note,
          sourceUrl
        })
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(getApiErrorMessage(data, "Unable to place order."));
      }

      setSuccess("Order sent. We will contact you soon.");
      setCustomerName("");
      setCustomerPhone("");
      setCity("");
      setNote("");
    } catch (orderError) {
      setError(
        orderError instanceof Error
          ? orderError.message
          : "Unable to place order."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-ink/78 px-4 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto border border-bone/10 bg-asphalt p-5 shadow-redhard">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase text-acid">Place order</p>
            <h2 className="mt-1 font-display text-4xl uppercase leading-none text-bone">
              {product.name}
            </h2>
            <p className="mt-2 text-lg font-black text-acid">${product.price}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center border border-bone/15 text-bone transition hover:border-ember hover:text-ember"
            aria-label="Close order form"
          >
            <X size={18} />
          </button>
        </div>

        {success ? (
          <div className="mt-6 border border-acid/40 bg-acid/10 p-5">
            <div className="flex items-center gap-3 text-acid">
              <CheckCircle2 size={22} />
              <p className="text-sm font-black uppercase">{success}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 inline-flex h-11 items-center justify-center bg-acid px-5 text-sm font-black uppercase text-ink transition hover:bg-volt"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submitOrder} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-black uppercase text-bone/55">
                  Size
                </span>
                <select
                  value={size}
                  onChange={(event) => setSize(event.target.value)}
                  required
                  className="mt-2 h-12 w-full border border-bone/10 bg-ink px-3 text-sm font-bold text-bone outline-none focus:border-acid"
                >
                  {product.sizes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-black uppercase text-bone/55">
                  Color
                </span>
                <select
                  value={color}
                  onChange={(event) => setColor(event.target.value)}
                  required
                  className="mt-2 h-12 w-full border border-bone/10 bg-ink px-3 text-sm font-bold text-bone outline-none focus:border-acid"
                >
                  {product.colors.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-black uppercase text-bone/55">
                  Name
                </span>
                <input
                  value={customerName}
                  onChange={(event) => setCustomerName(event.target.value)}
                  required
                  className="mt-2 h-12 w-full border border-bone/10 bg-ink px-3 text-sm text-bone outline-none focus:border-acid"
                />
              </label>
              <label className="block">
                <span className="text-xs font-black uppercase text-bone/55">
                  Phone
                </span>
                <input
                  value={customerPhone}
                  onChange={(event) => setCustomerPhone(event.target.value)}
                  required
                  inputMode="tel"
                  placeholder="+216 ..."
                  className="mt-2 h-12 w-full border border-bone/10 bg-ink px-3 text-sm text-bone outline-none placeholder:text-bone/30 focus:border-acid"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-xs font-black uppercase text-bone/55">
                City
              </span>
              <input
                value={city}
                onChange={(event) => setCity(event.target.value)}
                className="mt-2 h-12 w-full border border-bone/10 bg-ink px-3 text-sm text-bone outline-none focus:border-acid"
              />
            </label>

            <label className="block">
              <span className="text-xs font-black uppercase text-bone/55">
                Note
              </span>
              <textarea
                value={note}
                onChange={(event) => setNote(event.target.value)}
                rows={3}
                className="mt-2 w-full resize-none border border-bone/10 bg-ink px-3 py-3 text-sm text-bone outline-none focus:border-acid"
              />
            </label>

            {error && (
              <p className="border border-ember/50 bg-ember/10 px-3 py-2 text-sm font-bold text-ember">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-14 w-full items-center justify-center gap-3 bg-acid px-5 text-sm font-black uppercase text-ink transition hover:bg-volt disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : <PackageCheck size={18} />}
              {loading ? "Sending order" : "Send order"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

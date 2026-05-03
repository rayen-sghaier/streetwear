export type OrderStatus = "New" | "Contacted" | "Confirmed" | "Cancelled";

export type Order = {
  _id: string;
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
  createdAt: string;
  updatedAt: string;
};

export const orderStatuses: OrderStatus[] = [
  "New",
  "Contacted",
  "Confirmed",
  "Cancelled"
];

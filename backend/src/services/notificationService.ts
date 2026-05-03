import { env } from "../config/env";
import { IOrder } from "../models/Order";

function formatOrderMessage(order: IOrder) {
  return [
    "DROPZONE - New order",
    `Product: ${order.productName}`,
    `Price: $${order.price}`,
    `Size: ${order.size}`,
    `Color: ${order.color}`,
    `Customer: ${order.customerName}`,
    `Phone: ${order.customerPhone}`,
    order.city ? `City: ${order.city}` : "",
    order.note ? `Note: ${order.note}` : "",
    order.sourceUrl ? `Link: ${order.sourceUrl}` : ""
  ]
    .filter(Boolean)
    .join("\n");
}

export async function notifyNewOrder(order: IOrder) {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
    return {
      sent: false,
      error: "Telegram notification is not configured."
    };
  }

  const response = await fetch(
    `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        chat_id: env.TELEGRAM_CHAT_ID,
        text: formatOrderMessage(order)
      })
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    return {
      sent: false,
      error: errorText.slice(0, 500)
    };
  }

  return {
    sent: true,
    error: undefined
  };
}

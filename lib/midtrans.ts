import { createHash } from "node:crypto";

/**
 * Midtrans payment gateway integration (Indonesia).
 *
 * Uses the Snap API directly via fetch — no SDK dependency required.
 * Snap presents a single payment popup supporting QRIS, GoPay, ShopeePay,
 * bank transfer / Virtual Account, credit/debit cards, and more.
 *
 * Docs: https://docs.midtrans.com/reference/snap-preferences
 *
 * Required environment variables (see .env.example):
 *   MIDTRANS_SERVER_KEY            – secret server key (NEVER expose to client)
 *   NEXT_PUBLIC_MIDTRANS_CLIENT_KEY – public client key (used by snap.js)
 *   MIDTRANS_IS_PRODUCTION        – "true" for production, otherwise sandbox
 */

const IS_PRODUCTION = process.env.MIDTRANS_IS_PRODUCTION === "true";

/** Base URL for the Snap API (sandbox vs production). */
export const SNAP_API_BASE_URL = IS_PRODUCTION
  ? "https://app.midtrans.com/snap/v1"
  : "https://app.sandbox.midtrans.com/snap/v1";

/** URL for the client-side snap.js popup loader. */
export const SNAP_JS_URL = IS_PRODUCTION
  ? "https://app.midtrans.com/snap/snap.js"
  : "https://app.sandbox.midtrans.com/snap/snap.js";

function getServerKey(): string {
  const key = process.env.MIDTRANS_SERVER_KEY;
  if (!key) {
    throw new Error(
      "MIDTRANS_SERVER_KEY is not set. Add it to your .env.local file."
    );
  }
  return key;
}

/** A single line item in an order. */
export interface OrderItem {
  id: string;
  /** Unit price in IDR (whole rupiah — Midtrans does not accept decimals). */
  price: number;
  quantity: number;
  name: string;
}

/** Optional customer details forwarded to Midtrans. */
export interface CustomerDetails {
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
}

export interface CreateTransactionInput {
  orderId: string;
  items: OrderItem[];
  customer?: CustomerDetails;
}

export interface SnapTransaction {
  token: string;
  redirect_url: string;
}

/**
 * Creates a Snap transaction and returns the token used to open the popup.
 * The gross_amount is derived from the items so the client cannot tamper
 * with the total — prices are resolved server-side by the caller.
 */
export async function createSnapTransaction({
  orderId,
  items,
  customer,
}: CreateTransactionInput): Promise<SnapTransaction> {
  const grossAmount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Midtrans Snap uses HTTP Basic auth: base64(serverKey + ":").
  const auth = Buffer.from(`${getServerKey()}:`).toString("base64");

  const response = await fetch(`${SNAP_API_BASE_URL}/transactions`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Basic ${auth}`,
    },
    body: JSON.stringify({
      transaction_details: {
        order_id: orderId,
        gross_amount: grossAmount,
      },
      item_details: items,
      customer_details: customer,
      credit_card: { secure: true },
    }),
    // Payment creation must never be cached.
    cache: "no-store",
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(
      `Midtrans Snap request failed (${response.status}): ${errorBody}`
    );
  }

  return (await response.json()) as SnapTransaction;
}

/**
 * Verifies the signature_key on a Midtrans HTTP notification (webhook).
 *
 * signature_key = sha512(order_id + status_code + gross_amount + serverKey)
 * See: https://docs.midtrans.com/reference/notification-webhooks
 */
export function verifyNotificationSignature(payload: {
  order_id: string;
  status_code: string;
  gross_amount: string;
  signature_key: string;
}): boolean {
  const expected = createHash("sha512")
    .update(
      `${payload.order_id}${payload.status_code}${payload.gross_amount}${getServerKey()}`
    )
    .digest("hex");

  return expected === payload.signature_key;
}

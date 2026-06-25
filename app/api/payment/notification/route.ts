import { NextResponse, type NextRequest } from "next/server";
import { verifyNotificationSignature } from "@/lib/midtrans";

/**
 * POST /api/payment/notification
 *
 * Midtrans HTTP notification (webhook) endpoint. Configure this URL in your
 * Midtrans dashboard under Settings → Configuration → Payment Notification URL:
 *   https://<your-domain>/api/payment/notification
 *
 * Midtrans calls this endpoint whenever a transaction's status changes.
 * We MUST verify the signature_key before trusting any field, then resolve
 * the effective payment status.
 *
 * Docs: https://docs.midtrans.com/reference/notification-webhooks
 */

interface MidtransNotification {
  order_id: string;
  status_code: string;
  gross_amount: string;
  signature_key: string;
  transaction_status: string;
  fraud_status?: string;
  payment_type?: string;
}

export async function POST(request: NextRequest) {
  let payload: MidtransNotification;

  try {
    payload = (await request.json()) as MidtransNotification;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  // 1. Verify authenticity before acting on anything.
  if (!verifyNotificationSignature(payload)) {
    console.warn(
      `[payment] Rejected notification with bad signature for order ${payload.order_id}`
    );
    return NextResponse.json(
      { error: "Invalid signature." },
      { status: 403 }
    );
  }

  // 2. Resolve the effective status.
  const { transaction_status, fraud_status, order_id } = payload;
  let status: "paid" | "pending" | "failed" | "challenge" = "pending";

  if (
    transaction_status === "capture" ||
    transaction_status === "settlement"
  ) {
    status = fraud_status === "challenge" ? "challenge" : "paid";
  } else if (transaction_status === "pending") {
    status = "pending";
  } else {
    // deny, cancel, expire, failure
    status = "failed";
  }

  // 3. Update your order record here (DB write, fulfillment, email, etc.).
  // This demo has no persistence layer, so we just log the resolved status.
  console.log(
    `[payment] Order ${order_id} → ${status} (transaction_status=${transaction_status})`
  );

  // Always acknowledge with 200 so Midtrans stops retrying.
  return NextResponse.json({ received: true });
}

import { NextResponse, type NextRequest } from "next/server";
import { randomUUID } from "node:crypto";
import { PRODUCTS } from "@/lib/data";
import {
  createSnapTransaction,
  type CustomerDetails,
  type OrderItem,
} from "@/lib/midtrans";

/**
 * POST /api/payment
 *
 * Creates a Midtrans Snap transaction and returns the Snap token used to
 * open the payment popup on the client.
 *
 * Request body:
 *   {
 *     items: { id: string; quantity: number }[],
 *     customer?: { first_name, last_name, email, phone }
 *   }
 *
 * Prices are resolved server-side from the product catalog so the client
 * cannot manipulate the amount charged.
 */

// Catalog prices are stored in USD; Midtrans transacts in whole IDR.
const USD_TO_IDR = 16000;

function toIdr(usd: number): number {
  return Math.round(usd * USD_TO_IDR);
}

interface CartLine {
  id: string;
  quantity: number;
}

export async function POST(request: NextRequest) {
  let body: { items?: CartLine[]; customer?: CustomerDetails };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const lines = body.items;
  if (!Array.isArray(lines) || lines.length === 0) {
    return NextResponse.json(
      { error: "Cart is empty — `items` must be a non-empty array." },
      { status: 400 }
    );
  }

  // Resolve each line against the trusted catalog.
  const items: OrderItem[] = [];
  for (const line of lines) {
    const product = PRODUCTS.find((p) => p.id === line.id);
    if (!product) {
      return NextResponse.json(
        { error: `Unknown product id: ${line.id}` },
        { status: 400 }
      );
    }

    const quantity = Number(line.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      return NextResponse.json(
        { error: `Invalid quantity for product ${line.id}` },
        { status: 400 }
      );
    }

    items.push({
      id: product.id,
      name: product.name.slice(0, 50), // Midtrans caps name length.
      price: toIdr(product.price),
      quantity,
    });
  }

  const orderId = `ORDER-${Date.now()}-${randomUUID().slice(0, 8)}`;

  try {
    const transaction = await createSnapTransaction({
      orderId,
      items,
      customer: body.customer,
    });

    return NextResponse.json({
      orderId,
      token: transaction.token,
      redirectUrl: transaction.redirect_url,
    });
  } catch (error) {
    console.error("[payment] Failed to create Snap transaction:", error);
    return NextResponse.json(
      { error: "Failed to create payment transaction." },
      { status: 502 }
    );
  }
}

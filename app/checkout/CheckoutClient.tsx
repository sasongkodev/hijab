"use client";

import { useState } from "react";
import Script from "next/script";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Loader2 } from "lucide-react";
import type { Product } from "@/lib/types";

/**
 * Minimal global typing for the Midtrans Snap popup injected by snap.js.
 */
declare global {
  interface Window {
    snap?: {
      pay: (
        token: string,
        callbacks: {
          onSuccess?: (result: unknown) => void;
          onPending?: (result: unknown) => void;
          onError?: (result: unknown) => void;
          onClose?: () => void;
        }
      ) => void;
    };
  }
}

interface CheckoutClientProps {
  product: Product;
  quantity: number;
  snapJsUrl: string;
  clientKey: string;
}

type Status = "idle" | "loading" | "pending" | "success" | "error";

// Catalog prices are USD; mirror the server conversion for display only.
const USD_TO_IDR = 16000;
const idr = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export default function CheckoutClient({
  product,
  quantity,
  snapJsUrl,
  clientKey,
}: CheckoutClientProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");

  const totalIdr = Math.round(product.price * USD_TO_IDR) * quantity;

  async function handlePay() {
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: [{ id: product.id, quantity }],
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Unable to start payment.");
      }

      if (!window.snap) {
        throw new Error("Payment module is still loading. Please try again.");
      }

      window.snap.pay(data.token, {
        onSuccess: () => {
          setStatus("success");
          setMessage("Payment successful. Thank you for your order!");
        },
        onPending: () => {
          setStatus("pending");
          setMessage("Waiting for your payment to be completed.");
        },
        onError: () => {
          setStatus("error");
          setMessage("Payment failed. Please try again.");
        },
        onClose: () => {
          setStatus((prev) => (prev === "loading" ? "idle" : prev));
        },
      });
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    }
  }

  return (
    <>
      {/* Load Midtrans Snap popup library with the public client key. */}
      <Script
        src={snapJsUrl}
        data-client-key={clientKey}
        strategy="afterInteractive"
      />

      <div className="container mx-auto max-w-2xl px-6 py-12">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 text-xs uppercase tracking-wider text-gray-400"
        >
          <ol className="flex items-center space-x-2">
            <li>
              <Link href="/" className="hover:text-orange-500 transition-colors">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link
                href="/shop"
                className="hover:text-orange-500 transition-colors"
              >
                Shop
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-800 font-bold" aria-current="page">
              Checkout
            </li>
          </ol>
        </nav>

        <h1 className="mb-8 text-3xl font-extrabold uppercase tracking-wider text-gray-900">
          Checkout
        </h1>

        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-500">
            Order Summary
          </h2>

          <div className="flex items-center gap-4 border-b border-gray-100 pb-4">
            <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded bg-gray-100">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-800">{product.name}</p>
              <p className="text-sm text-gray-500">Qty: {quantity}</p>
            </div>
            <p className="font-bold text-gray-900">
              {idr.format(Math.round(product.price * USD_TO_IDR) * quantity)}
            </p>
          </div>

          <div className="flex items-center justify-between pt-4">
            <span className="text-sm font-bold uppercase tracking-wider text-gray-900">
              Total
            </span>
            <span className="text-xl font-extrabold text-gray-900">
              {idr.format(totalIdr)}
            </span>
          </div>
        </div>

        {message && (
          <p
            role="status"
            className={`mt-4 rounded-md px-4 py-3 text-sm font-medium ${
              status === "success"
                ? "bg-emerald-50 text-emerald-700"
                : status === "error"
                  ? "bg-red-50 text-red-700"
                  : "bg-amber-50 text-amber-700"
            }`}
          >
            {message}
          </p>
        )}

        <button
          onClick={handlePay}
          disabled={status === "loading" || status === "success"}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-black py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Processing...
            </>
          ) : (
            <>Pay {idr.format(totalIdr)}</>
          )}
        </button>

        <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-400">
          <ShieldCheck className="h-4 w-4" />
          Secured by Midtrans · QRIS, GoPay, ShopeePay, VA &amp; cards
        </p>
      </div>
    </>
  );
}

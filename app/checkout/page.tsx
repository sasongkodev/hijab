import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { PRODUCTS } from "@/lib/data";
import { SNAP_JS_URL } from "@/lib/midtrans";
import CheckoutClient from "./CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout | Modest Shop",
  description: "Securely complete your purchase with Midtrans.",
};

export default async function CheckoutPage(props: PageProps<"/checkout">) {
  const { product: productId, qty } = await props.searchParams;

  // Default to the first product if none specified (demo convenience).
  const id = typeof productId === "string" ? productId : PRODUCTS[0].id;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const parsedQty = typeof qty === "string" ? parseInt(qty, 10) : 1;
  const quantity =
    Number.isInteger(parsedQty) && parsedQty >= 1 && parsedQty <= 99
      ? parsedQty
      : 1;

  const clientKey = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY ?? "";

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50">
        <CheckoutClient
          product={product}
          quantity={quantity}
          snapJsUrl={SNAP_JS_URL}
          clientKey={clientKey}
        />
      </main>
      <Footer />
    </>
  );
}

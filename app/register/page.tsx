import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import RegisterClient from "./RegisterClient";

export const metadata: Metadata = {
  title: "Create Account | Modest Shop",
  description:
    "Create a ModestShop account to enjoy faster checkout, order tracking, and exclusive offers on premium modest fashion.",
};

export default function RegisterPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50">
        <RegisterClient />
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import LoginClient from "./LoginClient";

export const metadata: Metadata = {
  title: "Sign In | Modest Shop",
  description:
    "Sign in to your ModestShop account to manage orders, track shipments, and check out faster.",
};

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50">
        <LoginClient />
      </main>
      <Footer />
    </>
  );
}

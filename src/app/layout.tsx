import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppChatButton from "@/components/WhatsAppChatButton";
import { AuthProvider } from "@/components/AuthProvider";
import { CartProvider } from "@/components/CartProvider";
import { WishlistProvider } from "@/components/WishlistProvider";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Lavante — Cosmetics, Grooming & Footwear", template: "%s | Lavante" },
  description: "Thoughtful cosmetics and grooming essentials, with a curated footwear collection. Delivered across Nigeria.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} min-h-full antialiased`}>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <SiteHeader />
              <main>{children}</main>
              <SiteFooter />
              <WhatsAppChatButton />
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

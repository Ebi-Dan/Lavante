import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppChatButton from "@/components/WhatsAppChatButton";
import { CartProvider } from "@/components/CartProvider";
import { WishlistProvider } from "@/components/WishlistProvider";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Lavante — Men's Footwear & Grooming", template: "%s | Lavante" },
  description: "Premium men's footwear and grooming essentials in Lagos and across Nigeria.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} min-h-full antialiased`}>
        <CartProvider>
          <WishlistProvider>
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
            <WhatsAppChatButton />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}

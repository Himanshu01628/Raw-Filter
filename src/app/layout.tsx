import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "No Filter Juice | Fruit Juice Shop Concept",
  description:
    "Explore a fruit juice shop concept with flavor showcases, animated brand storytelling, product pages, and a sample shopping cart.",
  openGraph: {
    type: "website",
    title: "No Filter Juice | Fruit Juice Shop Concept",
    description:
      "A Next.js fruit juice storefront prototype with product discovery and animated storytelling.",
  },
  twitter: {
    card: "summary",
    title: "No Filter Juice | Fruit Juice Shop Concept",
    description:
      "A fruit juice storefront prototype featuring flavor discovery and animated product stories.",
  },
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import SmoothScrolling from "@/components/ui/SmoothScrolling";

import LoadingScreen from "@/components/LoadingScreen";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/cart/CartDrawer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`${outfit.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans selection:bg-mango-500 selection:text-white bg-foreground">
        <SmoothScrolling />
        <CartProvider>
          <LoadingScreen />
          <CartDrawer />
          <Navbar />
          <main className="flex-grow flex flex-col relative z-10 bg-background">
            <PageTransition>
              {children}
            </PageTransition>
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}

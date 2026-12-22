import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FAST FOOD — Order Fresh & Hot",
  description: "FAST FOOD Customer Ordering & Restaurant CRM",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-brand-background text-brand-text antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

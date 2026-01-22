import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Inter as requested for premium look
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SkinGenius - AI Personalized Skincare",
  description: "Get your personalized AI dermatologist report, skincare routine, and lifestyle tips.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AURORA+ | A little space to feel",
  description:
    "A calm, private space to check in with yourself and explore what you’re feeling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

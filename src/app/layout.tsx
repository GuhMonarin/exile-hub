import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Exile Hub",
  description: "Community-driven toolkit portal for Path of Exile 2 (Phase 0 diagnostic build).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}

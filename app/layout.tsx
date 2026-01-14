import type { Metadata } from "next";
import { Providers } from "./providers/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "CXSignal - Product Friction Intelligence",
  description: "Track product friction, align teams, and prioritise the right improvements.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

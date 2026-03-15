import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MYFLIX",
  description: "Your personal video streaming platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

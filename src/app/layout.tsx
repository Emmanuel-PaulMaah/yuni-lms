import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yuni",
  description: "A modern LMS built with Next.js, Prisma, Stripe, and S3.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

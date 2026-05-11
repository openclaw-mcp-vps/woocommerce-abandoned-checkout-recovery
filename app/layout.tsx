import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Recover Abandoned WooCommerce Checkouts with SMS",
  description: "Tracks WooCommerce checkout abandonment and sends targeted SMS recovery campaigns with discount codes and personalized messages to recover lost sales."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0f8c115a-322b-44a5-8872-1a7d2cf26555"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}

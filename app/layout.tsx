import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Ceyflow | Simple order and operations systems for Sri Lankan businesses", template: "%s | Ceyflow" },
  description: "Ceyflow builds simple operations systems for Sri Lankan product businesses: orders, customers, suppliers, complaints and staff in one place. Made in Sri Lanka. Book a free demo on a video call.",
  openGraph: { title: "Ceyflow | Your whole business in one simple system", description: "Orders, customers, suppliers, complaints and staff in one place. Made in Sri Lanka.", locale: "en_LK", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#060f26" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&family=Sora:wght@500;600;700;800&family=Noto+Sans+Sinhala:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}

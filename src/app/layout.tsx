import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "CA Poonam Pathak | Chartered Accountant | NRI Taxation | Independent Director",
  description:
    "CA Poonam Pathak (FCA) — Trusted advisor in Company Law, NRI Taxation & Corporate Governance. IICA Qualified Independent Director. Top 40 FinFluencer 2024 by ICAI. Based in Navi Mumbai.",
  keywords: [
    "CA Poonam Pathak",
    "Chartered Accountant Navi Mumbai",
    "NRI Taxation Expert",
    "Independent Director India",
    "Company Law",
    "POSH Compliance",
    "GST Registration",
    "Tax Filing Kharghar",
    "Startup Registration",
    "Financial Goal Planning",
  ],
  authors: [{ name: "CA Poonam Pathak" }],
  openGraph: {
    title: "CA Poonam Pathak | Chartered Accountant & Independent Director",
    description:
      "Over 8 years of expertise in Company Law, NRI Taxation & Corporate Governance. IICA Qualified Independent Director. Top 40 FinFluencer 2024.",
    type: "website",
    locale: "en_IN",
    siteName: "CA Poonam Pathak",
  },
  twitter: {
    card: "summary_large_image",
    title: "CA Poonam Pathak | Chartered Accountant & Independent Director",
    description:
      "Trusted advisor in Company Law, NRI Taxation & Corporate Governance. Based in Navi Mumbai.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

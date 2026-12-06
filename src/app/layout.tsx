import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
  title: "Buna Online Service | ቡና ኦንላይን ሰርቪስ",
  description:
    "Your trusted partner for online services in Ethiopia — Addis Land, EGP, National ID, Business Registration, Business License, and Stationery Services. | ለሁሉም የኦንላይን አገልግሎቶች ታማኝ አጋርዎ።",
  keywords: [
    "Buna Online Service",
    "ቡና ኦንላይን ሰርቪስ",
    "Ethiopia online services",
    "Addis Land",
    "EGP services",
    "National ID Ethiopia",
    "Business registration Ethiopia",
    "Ethiopian online services",
  ],
  authors: [{ name: "Buna Online Service" }],
  creator: "Buna Online Service",
  openGraph: {
    title: "Buna Online Service | ቡና ኦንላይን ሰርቪስ",
    description: "Your trusted partner for online services in Ethiopia.",
    type: "website",
    locale: "am_ET",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="am" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@400;500;600;700;800&family=Noto+Sans+Ethiopic:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}

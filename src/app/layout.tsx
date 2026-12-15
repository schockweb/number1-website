import type { Metadata } from "next";
import "./globals.css";
import ConstructionBanner from "@/components/ConstructionBanner";

export const metadata: Metadata = {
  title: "Number1.Studios | Legacy systems & custom websites",
  description: "Number1.Studios designs and develops systems for companies with legacy systems, and builds custom websites.",
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Syne:wght@400..800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {/* The sign-in and language providers belonged to the older pages,
            which are hidden for launch (see src/proxy.ts). */}
        {children}
        <ConstructionBanner />
      </body>
    </html>
  );
}


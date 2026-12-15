import type { Metadata } from "next";
import "./globals.css";
import AuthProvider from "@/components/AuthProvider";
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
        {/* The older pages are hidden for launch (see src/proxy.ts), but they
            are still built, and their useSession() calls need this provider.
            session={null} keeps it from calling the hidden sign-in API. */}
        <AuthProvider session={null}>
          {children}
          <ConstructionBanner />
        </AuthProvider>
      </body>
    </html>
  );
}


import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Dancing_Script, Playfair_Display, Poppins } from "next/font/google";
import { Providers } from "@/components/site/providers";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { CartSheet } from "@/components/cart/cart-sheet";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});
const dancing = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://daffodilbakery.in/"),
  title: {
    default: "Daffodil Bakery — Baked with love, fresh every morning",
    template: "%s · Daffodil Bakery",
  },
  description:
    "Boutique bakery in Panchkula for celebration cakes, cupcakes, sourdough, pastries, cookies and donuts. Eggless options, custom cakes and same-day delivery.",
  generator: "Next.js",
  authors: [{ name: "Meenakshi", url: "https://daffodilbakery.in" }],
  creator: "Daffodil Bakery",
  publisher: "Daffodil Bakery",
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Daffodil Bakery",
    url: "https://daffodilbakery.in/",
    images: [
      {
        url: "/images/og-homepage.jpg",
        width: 1200,
        height: 630,
        alt: "Daffodil Bakery — fresh cakes and pastries",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@daffodilbakery",
    creator: "@daffodilbakery",
    images: ["/images/og-homepage.jpg"],
  },
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
  alternates: {
    canonical: "https://daffodilbakery.in/",
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#FFC928",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${poppins.variable} ${dancing.variable} bg-background`}
    >
      <body className="antialiased">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:font-semibold"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <CartSheet />
          <WhatsAppButton />
        </Providers>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}

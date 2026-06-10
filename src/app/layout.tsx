import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080A0F",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://veritasqatar.com"),
  title: {
    default: "Veritas Consultancy W.L.L. | Management & Regulatory Advisory — Doha, Qatar",
    template: "%s | Veritas Consultancy W.L.L.",
  },
  description:
    "Veritas Consultancy W.L.L. is a Doha-based management consultancy specialising in AML/CFT compliance advisory, AML/CFT independent reviews, regulatory compliance solutions, AML software implementation support, governance risk & compliance (GRC), transfer pricing documentation, and financial advisory — serving regulated entities and corporates across Qatar and the GCC.",
  keywords: [
    "Veritas Consultancy W.L.L.",
    "management consultancy Qatar",
    "AML CFT advisory Qatar",
    "AML CFT independent review Qatar",
    "regulatory compliance solutions Qatar",
    "AML software implementation Qatar",
    "governance risk compliance Qatar",
    "GRC advisory Qatar",
    "risk advisory Qatar",
    "financial advisory Doha",
    "compliance consultancy Qatar",
    "transfer pricing documentation Qatar",
    "finance transformation GCC",
    "bookkeeping outsourcing Qatar",
    "internal control review Qatar",
    "feasibility study Qatar",
    "BPO advisory GCC",
    "accounting support Doha",
    "Veritas Consultancy",
    "management consultancy Doha",
  ],
  authors: [{ name: "Veritas Consultancy W.L.L.", url: "https://veritasqatar.com" }],
  creator: "Veritas Consultancy W.L.L.",
  publisher: "Veritas Consultancy W.L.L.",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://veritasqatar.com",
    siteName: "Veritas Consultancy W.L.L.",
    title: "Veritas Consultancy W.L.L. | Management & Regulatory Advisory — Doha, Qatar",
    description:
      "Doha-based management consultancy. AML/CFT advisory, independent reviews, regulatory compliance solutions, GRC, risk advisory, and financial advisory across Qatar and the GCC.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Veritas Consultancy W.L.L." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Veritas Consultancy W.L.L. | Management & Regulatory Advisory — Qatar",
    description:
      "Doha-based management consultancy. AML/CFT advisory, independent reviews, regulatory compliance, GRC, risk advisory — Qatar & GCC.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/icon-32.png", sizes: "32x32", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  alternates: {
    canonical: "https://veritasqatar.com",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <head>
        {/* Google Analytics placeholder — replace GA_MEASUREMENT_ID */}
        {/* <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID" /> */}
        {/* <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','GA_MEASUREMENT_ID');` }} /> */}
      </head>
      <body className="bg-[#080A0F] text-[#F5F0E8] antialiased">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Playfair_Display, Montserrat } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mirageparadise.in"),
  title: "Mirage Paradise Builders & Developers | Navi Mumbai’s Trusted Luxury Builders — 5 Lac+ Sq. Ft. Delivered",
  description:
    "Mirage Paradise Builders & Developers — Mumbai & Navi Mumbai luxury builders. 5 Lac+ sq. ft. delivered, 4 completed towers, 3,000+ homes, G+18 Diamond Empire 550 flats. Partnered • Invested • Affiliated across Kharghar • Taloja • Ulwe • Panvel • Bhiwandi. Enquire: 9594935445 • 99hectors@gmail.com",
  keywords:
    "Mirage Paradise, builders Navi Mumbai, Kharghar One, Diamond Empire Bhiwandi, Ashtavinayak Residency, Ulwe, Panvel, CIDCO, luxury builders Mumbai, 99 Hectors",
  openGraph: {
    title: "Mirage Paradise Builders & Developers",
    description: "Luxury builders • 5 Lac+ sq. ft. • G+18 Diamond Empire 550 Flats • Navi Mumbai's trusted name",
    images: ["/assets/logo/mirage-paradise-logo.png"],
    type: "website",
    locale: "en_IN",
  },
  icons: {
    icon: "/assets/logo/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${playfair.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FDFBF7] text-[#2C1E13]">
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}

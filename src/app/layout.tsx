import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Noto_Sans_Devanagari,
  Noto_Serif_Devanagari,
  Plus_Jakarta_Sans,
  Rozha_One,
} from "next/font/google";
import "./globals.css";

const rozhaOne = Rozha_One({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-rozha",
  display: "swap",
});

const notoSerifDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif-hi",
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-hi",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif-en",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-en",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"
  ),
  title: "Pushpanjali Kumari | Assistant Professor of Hindi",
  description:
    "Academic portfolio of Pushpanjali Kumari (पुष्पांजलि कुमारी), Assistant Professor in the Department of Hindi at Shaheed Smarak Government PG College, Tigaon, Faridabad, Haryana, and Ph.D. Scholar at the University of Delhi researching Contemporary Hindi Poetry and Vinod Kumar Shukla.",
  keywords: [
    "Pushpanjali Kumari",
    "पुष्पांजलि कुमारी",
    "Assistant Professor Hindi",
    "Shaheed Smarak Government PG College Tigaon",
    "Contemporary Hindi Poetry",
    "Vinod Kumar Shukla",
    "Modern Hindi Poetry",
    "Women Discourse",
    "Delhi University",
    "JNU",
    "BHU",
    "HPSC",
    "UGC NET JRF",
  ],
  openGraph: {
    title: "Pushpanjali Kumari — Assistant Professor of Hindi",
    description:
      "आधुनिक साहित्य | Contemporary Hindi Poetry, Vinod Kumar Shukla, Women's Discourse, and my academic journey across BHU, JNU, DU & Government College, Tigaon.",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/images/hero-jnu.webp", width: 1080, height: 1440 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hi"
      className={`${rozhaOne.variable} ${notoSerifDevanagari.variable} ${notoSansDevanagari.variable} ${cormorantGaramond.variable} ${plusJakartaSans.variable} scroll-smooth`}
    >
      <body className="antialiased selection:bg-[#6B1D2F]/20 selection:text-[#6B1D2F]">
        {children}
      </body>
    </html>
  );
}

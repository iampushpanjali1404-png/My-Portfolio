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
  metadataBase: new URL("https://pushpanjali-kumari.vercel.app"),
  applicationName: "Pushpanjali Kumari",
  alternates: {
    canonical: "https://pushpanjali-kumari.vercel.app",
  },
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    siteName: "Pushpanjali Kumari",
    title: "Pushpanjali Kumari — Assistant Professor of Hindi",
    description:
      "आधुनिक साहित्य | Contemporary Hindi Poetry, Vinod Kumar Shukla, Women's Discourse, and my academic journey across BHU, JNU, DU & Government College, Tigaon.",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/images/seminar-portrait.webp", width: 960, height: 1280 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://pushpanjali-kumari.vercel.app/#website",
        name: "Pushpanjali Kumari",
        alternateName: ["पुष्पांजलि कुमारी", "Pushpanjali Kumari Hindi Portfolio"],
        url: "https://pushpanjali-kumari.vercel.app/",
      },
      {
        "@type": "ProfilePage",
        "@id": "https://pushpanjali-kumari.vercel.app/#profilepage",
        url: "https://pushpanjali-kumari.vercel.app/",
        name: "Pushpanjali Kumari | Assistant Professor of Hindi",
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://pushpanjali-kumari.vercel.app/images/seminar-portrait.webp",
        },
        mainEntity: { "@id": "https://pushpanjali-kumari.vercel.app/#person" },
      },
      {
        "@type": "Person",
        "@id": "https://pushpanjali-kumari.vercel.app/#person",
        name: "Pushpanjali Kumari",
        alternateName: "पुष्पांजलि कुमारी",
        honorificPrefix: "Ms.",
        jobTitle: "Assistant Professor, Department of Hindi",
        worksFor: {
          "@type": "CollegeOrUniversity",
          name: "Shaheed Smarak Government PG College, Tigaon, Faridabad, Haryana",
        },
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "University of Delhi" },
          { "@type": "CollegeOrUniversity", name: "Jawaharlal Nehru University" },
          { "@type": "CollegeOrUniversity", name: "Banaras Hindu University" },
        ],
        knowsAbout: [
          "Contemporary Hindi Poetry",
          "Vinod Kumar Shukla",
          "Modern Hindi Poetry",
          "Women's Discourse",
          "Hindi Literature",
        ],
        knowsLanguage: ["Hindi", "English", "Bhojpuri", "Bengali"],
        email: "mailto:iampushpanjali1404@gmail.com",
        url: "https://pushpanjali-kumari.vercel.app/",
        image: "https://pushpanjali-kumari.vercel.app/images/seminar-portrait.webp",
        sameAs: ["https://www.linkedin.com/in/pushpanjali-singh-06a415182"],
      },
    ],
  };

  return (
    <html
      lang="hi"
      className={`${rozhaOne.variable} ${notoSerifDevanagari.variable} ${notoSansDevanagari.variable} ${cormorantGaramond.variable} ${plusJakartaSans.variable} scroll-smooth`}
    >
      <body className="antialiased selection:bg-[#6B1D2F]/20 selection:text-[#6B1D2F]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}

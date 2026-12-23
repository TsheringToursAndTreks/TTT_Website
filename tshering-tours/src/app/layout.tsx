import type { Metadata } from "next";
import {
  Fraunces,
  Work_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_URL, SITE_NAME, SOCIAL } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/ttt_logo.jpeg`,
  image: `${SITE_URL}/img/tigers-nest.jpg`,
  description:
    "Licensed Bhutanese tour operator in Thimphu offering cultural tours, trekking, nature tours, and cycling journeys across Bhutan since 2005.",
  telephone: "+975-17115200",
  email: "ttt.wangdi@gmail.com",
  foundingDate: "2005",
  founder: {
    "@type": "Person",
    name: "Tshering Wangdi",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "SD Building Above Nima High School, P.O. Box 767",
    addressLocality: "Thimphu",
    addressCountry: "BT",
  },
  sameAs: [SOCIAL.facebook, SOCIAL.instagram],
};

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/* Noto Serif Tibetan (OFL) cut down to the characters this site uses: 88 KB
   instead of 750 KB. Adding Dzongkha text with new characters means
   regenerating the file, see src/app/fonts/README.md. */
const notoTibetan = localFont({
  src: "./fonts/noto-serif-tibetan-subset.woff2",
  variable: "--font-noto-tibetan",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tshering Tours and Treks",
  description:
    "Discover authentic Bhutan with TTT Tshering Tours and Treks. Licensed Bhutanese tour operator offering cultural tours, trekking, and immersive Himalayan experiences.",
  keywords:
    "Bhutan tours, trekking Bhutan, Bhutan travel, Tiger's Nest, cultural tour Bhutan, Himalayan adventure",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${workSans.variable} ${plexMono.variable} ${notoTibetan.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

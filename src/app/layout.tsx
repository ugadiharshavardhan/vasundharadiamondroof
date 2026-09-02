import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Baskervville, Montserrat, Anton, Bebas_Neue } from "next/font/google";
import Header from "@/components/navigation/Header";
import Footer from "@/components/layout/Footer";
import SiteChrome from "@/components/layout/SiteChrome";
import SmoothScroll from "@/components/motion/SmoothScroll";
import ButterflyCursor from "@/components/motion/ButterflyCursor";
import ScrollToTop from "@/components/motion/ScrollToTop";
import { SITE_URL, SITE_NAME, SITE_TAGLINE, SITE_DESCRIPTION } from "@/lib/site";
import "@/styles/globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const baskervville = Baskervville({
  variable: "--font-baskerville",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-futura",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

// Matches the hero's ground so mobile browser chrome continues the page
// rather than banding against it.
export const viewport: Viewport = {
  themeColor: "#1c1512",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${manrope.variable} ${baskervville.variable} ${montserrat.variable} ${anton.variable} ${bebas.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        {/* Global flying-butterfly cursor — suppressed on /landing, which
            runs its own minimal cursor for the cinematic sequence. */}
        <SiteChrome>
          <ButterflyCursor />
        </SiteChrome>

        {/*
          SmoothScroll is a client boundary, but `children` are passed through
          as props — so Header, Footer and every page below stay server-rendered.
        */}
        <SmoothScroll>
          <SiteChrome>
            <Header />
          </SiteChrome>
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteChrome>
            <Footer />
          </SiteChrome>
          <SiteChrome>
            <ScrollToTop />
          </SiteChrome>
        </SmoothScroll>
      </body>
    </html>
  );
}

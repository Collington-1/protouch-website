import { Montserrat } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  metadataBase: new URL("https://protouchwebsiteservices.com"),
  title: {
    default: "ProTouch Website Services | Premium Web & App Development Agency",
    template: "%s | ProTouch Website Services",
  },
  description:
    "ProTouch Website Services builds premium websites, web apps, and mobile apps for startups, SMEs, enterprises, and government agencies. Enterprise-grade craft, six-figure results.",
  openGraph: {
    title: "ProTouch Website Services | Premium Web & App Development Agency",
    description:
      "Premium websites, web apps, and mobile apps built with enterprise-grade craft.",
    siteName: "ProTouch Website Services",
    type: "website",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "ProTouch Website Services",
    description:
      "Premium websites, web apps, and mobile apps built with enterprise-grade craft.",
    images: ["/logo.png"],
  },
};

// PLACEHOLDER — metadataBase above and sameAs/url below use a placeholder
// domain. Update to the real production domain before launch, and replace
// the OG image with a proper 1200x630 design (the logo alone is a weak
// social-share preview).
const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "ProTouch Website Services",
  description:
    "Premium web & app development agency for startups, SMEs, enterprises, and government agencies.",
  url: "https://protouchwebsiteservices.com",
  logo: "https://protouchwebsiteservices.com/logo.png",
  email: SITE.email,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE.address,
  },
  sameAs: Object.values(SITE.socials).filter((href) => href && href !== "#"),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-brand-soft-white text-brand-charcoal">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }}
        />
        <SmoothScrollProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

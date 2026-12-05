import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { profile } from "@/data/profile";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const description =
  "Pranav Sharma — AI engineer in Bengaluru building machine-learning systems, computer-vision pipelines and retrieval-augmented applications. Projects, case studies and an interactive AI lab.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: "PRANAV.AI — AI Engineer Portfolio",
    template: "%s · PRANAV.AI",
  },
  description,
  applicationName: "PRANAV.AI",
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  keywords: [
    "Pranav Sharma",
    "AI engineer",
    "machine learning engineer",
    "computer vision",
    "RAG",
    "generative AI",
    "Bengaluru",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: profile.siteUrl,
    title: "PRANAV.AI — AI Engineer Portfolio",
    description,
    siteName: "PRANAV.AI",
    locale: "en_IN",
    images: [
      {
        url: "/images/og.jpg",
        width: 1392,
        height: 752,
        alt: "Abstract neural network core in a dark AI laboratory scene.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PRANAV.AI — AI Engineer Portfolio",
    description,
    images: ["/images/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#04060c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-ink text-cream antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-cyan focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <script
          type="application/ld+json"
          // Only identity facts from the candidate's own profiles are described.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: profile.name,
              jobTitle: "AI Engineer",
              email: `mailto:${profile.email}`,
              url: profile.siteUrl,
              sameAs: [profile.github, profile.linkedin],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Bengaluru",
                addressCountry: "IN",
              },
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Nagarjuna College of Engineering and Technology",
              },
              knowsAbout: [
                "Machine Learning",
                "Deep Learning",
                "Computer Vision",
                "Retrieval-Augmented Generation",
                "Python",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}

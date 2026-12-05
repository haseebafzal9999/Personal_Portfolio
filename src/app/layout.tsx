import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VisibilityGovernor from "@/components/VisibilityGovernor";
import ConsultationProvider from "@/components/ConsultationProvider";
import ScrollProgress from "@/components/ScrollProgress";
import CursorGlow from "@/components/CursorGlow";
import SideNav from "@/components/SideNav";
import HaseebBot from "@/components/HaseebBot";
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Software Engineering Portfolio",
  keywords: [
    "Haseeb Afzal",
    "Full Stack Developer",
    "AI Engineer",
    "Generative AI",
    "Agentic AI",
    "RAG",
    "LangChain",
    "LangGraph",
    ".NET Developer",
    "ASP.NET Core MVC",
    "FastAPI",
    "React",
    "Angular",
    "Workflow Automation",
    "Portfolio",
    "Lahore",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Haseeb Afzal — Full Stack Developer & AI Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFCF5",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/haseeb.webp`,
  jobTitle: "Full Stack Developer & AI Engineer",
  description: SITE_DESCRIPTION,
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Engineering and Technology, Lahore" },
  worksFor: { "@type": "Organization", name: "ApexAutoSoft" },
  knowsAbout: ["ASP.NET Core", ".NET MVC", "FastAPI", "Generative AI", "Agentic AI", "RAG", "LangChain", "LangGraph", "React", "Angular", "Workflow automation"],
  sameAs: ["https://www.linkedin.com/in/haseebafzal1/", "https://github.com/haseebafzal9999"],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "en",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      </head>
      <body className="relative overflow-x-hidden bg-ivory font-sans text-ink antialiased">
        <ConsultationProvider>
          <VisibilityGovernor />
          <ScrollProgress />
          <CursorGlow />
          <Navbar />
          <SideNav />
          <main className="relative z-[2] w-full max-w-full overflow-x-clip">{children}</main>
          <Footer />
          <HaseebBot />
        </ConsultationProvider>
      </body>
    </html>
  );
}

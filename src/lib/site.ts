// Central site configuration for SEO metadata, sitemap, robots and structured data.
// Set NEXT_PUBLIC_SITE_URL in .env.local when your production domain is ready.

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const SITE_NAME = "Haseeb Afzal";

export const SITE_TITLE = "Haseeb Afzal | Full Stack Developer & AI Engineer";

export const SITE_DESCRIPTION =
  "Haseeb Afzal is a Full Stack Developer and AI Engineer building production-grade systems with .NET, ASP.NET Core MVC, FastAPI, React, Angular, Generative AI, Agentic AI, RAG, LangChain and LangGraph, plus business workflow automation with Zapier and Twilio.";

export const SITE_TAGLINE = "Full Stack Developer & AI Engineer — building smarter, automated systems.";

/**
 * The testimonial texts in src/lib/content.ts are SAMPLE text carried over from the
 * original template. Keep this false until you replace them with real client reviews.
 */
export const SHOW_TESTIMONIALS = false;

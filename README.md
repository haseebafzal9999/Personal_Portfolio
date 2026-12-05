# Haseeb Afzal — Portfolio

Full Stack Developer & AI Engineer · Next.js 14 · React Three Fiber (3D) · Framer Motion · Tailwind CSS · EmailJS

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

Production build: `npm run build` then `npm start`. Requires Node.js 18.18 or newer.

## What's inside

- Ivory & gold theme designed around the portrait, with a 3D gold orbit scene (ASP.NET Core · FastAPI · LangGraph · RAG · React · PostgreSQL)
- About, Skills, Experience & Education (from the CV), Services, 3D tool ring, live automation pipeline, ROI calculator
- 7 projects with demo videos — including **Apexautosoft VoiceHub** — with filters, hover preview, video player and detail modals
- CV and Resume: download buttons (PDFs in `public/`) and Google Drive links
- Free 30-minute call booking + contact form, both delivered to **haseebafzal99999@gmail.com** through EmailJS
- Assistant chat widget that answers questions about Haseeb and links to the right section

## Edit your details

Everything personal is in **`src/lib/profile.ts`**: name, title, phone, email, LinkedIn, GitHub, CV/Resume links, bio, skills, experience, education.

| What | File |
| --- | --- |
| Personal info, skills, experience, education | `src/lib/profile.ts` |
| Services, tools, process, "why me" | `src/lib/content.ts` |
| Projects (text, video, image) | `src/lib/projects.ts` |
| Site name / SEO / testimonials switch | `src/lib/site.ts` |
| Colours | `tailwind.config.ts` |

Project videos live in `public/videos`, thumbnails in `public/projects`, your photo is `public/haseeb.webp`.

### Testimonials

The five testimonial texts in `src/lib/content.ts` are **sample text** from the original template, so the section is hidden. When you have real client reviews, replace them and set `SHOW_TESTIMONIALS = true` in `src/lib/site.ts`.

## EmailJS setup (5 minutes, free plan)

The forms work **before** setup too — they open the visitor's mail app addressed to your Gmail. To send silently from the site, connect EmailJS:

1. Create a free account at https://www.emailjs.com
2. **Email Services → Add New Service → Gmail** → connect your Gmail account. Copy the **Service ID**.
3. **Email Templates → Create New Template**, then set:
   - **To Email:** `{{to_email}}`  (or type `haseebafzal99999@gmail.com` directly)
   - **Reply To:** `{{reply_to}}`
   - **Subject:** `{{subject}}`
   - **Content:**

     ```
     New {{form_type}} from your portfolio

     Name: {{from_name}}
     Email: {{from_email}}
     Phone: {{phone}}
     Company: {{company}}
     Service: {{service}}
     Preferred date: {{preferred_date}}
     Preferred time: {{preferred_time}}

     Message:
     {{message}}

     Sent: {{sent_at}}
     Page: {{page_url}}
     ```

   Save and copy the **Template ID**.
4. **Account → General** → copy your **Public Key**.
5. Paste the three values into `.env.local`:

   ```
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxxxx
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
   ```

6. Restart `npm run dev` and submit a form — it arrives in your inbox.

The destination address is the `CONTACT_EMAIL` constant in `src/lib/emailjs.ts`.

## Project structure

```
src/
  app/            layout, page, globals.css, manifest, robots, sitemap
  components/
    three/        HeroScene, ShapesScene (React Three Fiber)
    forms/        ContactForm, ConsultationForm (EmailJS)
    ui/           Tilt, SectionHeading, Logo, Socials, BrandIcons
    ...           Hero, About, Skills, Experience, Services, Tools, Projects, ...
  lib/            profile, content, projects, emailjs, hooks, site
public/           haseeb.webp, CV/Resume PDFs, logos, projects, videos, icons, og-image
```

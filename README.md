# Haseeb Afzal — Portfolio

**Full Stack Developer & AI Engineer** · Next.js 14 · React Three Fiber (3D) · Framer Motion · Tailwind CSS · EmailJS

✅ **Cloudflare Pages Ready** — Configured for free static deployment with `pages.dev` subdomain

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- **Node.js 18.18 or newer**
- **npm** (comes with Node.js)

### Installation & Development

```powershell
# 1. Install dependencies (Windows PowerShell)
npm install

# 2. Run development server
npm run dev
```

Open **http://localhost:3000** in your browser.

### Production Build (Test Locally)

```powershell
# Clean install dependencies
npm ci

# Type check
npx tsc --noEmit

# Build static export
npm run build
```

The static site will be generated in the `out` directory.

---

## 🌐 Deploy to Cloudflare Pages (100% FREE)

This portfolio is configured for **Cloudflare Pages Static HTML Export**. No server required — completely free hosting on Cloudflare's global CDN.

### Method 1: Git Integration (Recommended)

1. **Push your code to GitHub**
   ```powershell
   git add .
   git commit -m "Portfolio ready for deployment"
   git push origin main
   ```

2. **Connect to Cloudflare Pages**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - Navigate to **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**
   - Select your GitHub repository
   - Authorize Cloudflare to access the repository

3. **Configure Build Settings**
   ```
   Framework preset:        Next.js (Static HTML Export)
   Production branch:       main
   Build command:           npm run build
   Build output directory:  out
   ```

4. **Add Environment Variables** (Optional - for EmailJS)
   - Go to **Settings** → **Environment Variables**
   - Add your EmailJS credentials:
     ```
     NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxxxx
     NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxxxx
     NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
     NEXT_PUBLIC_SITE_URL=https://your-portfolio.pages.dev
     ```

5. **Deploy**
   - Click **Save and Deploy**
   - Cloudflare will build and deploy your site automatically
   - Your portfolio will be live at `https://your-project-name.pages.dev`

6. **Automatic Redeployment**
   - Every push to your `main` branch will trigger automatic redeployment
   - No manual action needed after initial setup

### Method 2: Direct Upload

If you prefer not to use Git:

```powershell
# 1. Build the static site
npm run build

# 2. Upload the 'out' directory
# Go to Cloudflare Dashboard → Workers & Pages → Create application
# → Pages → Upload assets → drag the 'out' folder
```

---

## 📧 EmailJS Setup (5 Minutes, Free Plan)

The contact and consultation forms work **before** setup — they open the visitor's mail app. To enable silent email delivery through the website:

### Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com](https://www.emailjs.com) and sign up (free plan is fine)
2. Verify your email address

### Step 2: Connect Gmail Service
1. Go to **Email Services** → **Add New Service**
2. Select **Gmail**
3. Connect your Gmail account: `haseebafzal99999@gmail.com`
4. Copy the **Service ID** (e.g., `service_abc1234`)

### Step 3: Create Email Template
1. Go to **Email Templates** → **Create New Template**
2. Set the template fields:

   **To Email:** `{{to_email}}`
   
   **From Name:** `{{from_name}}`
   
   **Reply To:** `{{reply_to}}`
   
   **Subject:** `{{subject}}`
   
   **Content:**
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

   ---
   Sent: {{sent_at}}
   Page: {{page_url}}
   ```

3. Save and copy the **Template ID** (e.g., `template_xyz5678`)

### Step 4: Get Public Key
1. Go to **Account** → **General**
2. Copy your **Public Key** (e.g., `aBcDeFgH1234567`)

### Step 5: Configure Environment Variables

**For Local Development:**

Create or edit `.env.local` in the project root:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_abc1234
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xyz5678
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=aBcDeFgH1234567
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**For Cloudflare Pages:**

Add the same variables in Cloudflare Dashboard:
- **Settings** → **Environment Variables** → **Add variable**
- Add all three EmailJS variables plus:
  ```
  NEXT_PUBLIC_SITE_URL=https://your-portfolio.pages.dev
  ```

### Step 6: Test
```powershell
# Restart dev server
npm run dev
```

Submit a test message through the contact form — it should arrive in your Gmail inbox!

---

## 📝 Customize Your Portfolio

All personal information is centralized in `src/lib/` files:

| **What to Change** | **File Location** |
|-------------------|------------------|
| Name, title, contact info, bio | `src/lib/profile.ts` |
| Skills, experience, education | `src/lib/profile.ts` |
| Services, tools, process, "why me" | `src/lib/content.ts` |
| Projects (text, video, images) | `src/lib/projects.ts` |
| Site name, SEO, testimonials toggle | `src/lib/site.ts` |
| Colors, fonts, theme | `tailwind.config.ts` |

### Replace Media Files

| **Asset Type** | **Location** | **Format** |
|---------------|-------------|-----------|
| Your photo | `public/haseeb.webp` | WebP, JPEG, or PNG |
| CV & Resume PDFs | `public/Haseeb_Afzal_CV.pdf`, `public/Haseeb_Afzal_Resume.pdf` | PDF |
| Project thumbnails | `public/projects/` | WebP or JPEG |
| Project demo videos | `public/videos/` | MP4 (H.264) |
| Tool logos | `public/logos/` | SVG (recommended) |
| OG image (social preview) | `public/og-image.png` | 1200×630 PNG |
| Favicons | `public/icon-192.png`, `public/icon-512.png` | PNG |

### Testimonials

The testimonial texts in `src/lib/content.ts` are **placeholder text** from the template. The testimonials section is currently hidden.

**To enable testimonials:**
1. Replace the sample text in `src/lib/content.ts` with real client reviews
2. Set `SHOW_TESTIMONIALS = true` in `src/lib/site.ts`

---

## 🏗️ Project Structure

```
HaseebAfzal-Portfolio/
├── src/
│   ├── app/                    # Next.js 14 App Router
│   │   ├── layout.tsx          # Root layout, metadata, structured data
│   │   ├── page.tsx            # Home page (all sections)
│   │   ├── globals.css         # Tailwind, fonts, global styles
│   │   ├── manifest.ts         # PWA manifest
│   │   ├── robots.ts           # SEO robots.txt
│   │   └── sitemap.ts          # SEO sitemap.xml
│   │
│   ├── components/
│   │   ├── three/              # React Three Fiber 3D scenes
│   │   │   ├── HeroScene.tsx   # Hero section orbital animation
│   │   │   └── ShapesScene.tsx # Tools section 3D ring
│   │   ├── forms/              # Contact forms with EmailJS
│   │   │   ├── ContactForm.tsx
│   │   │   ├── ConsultationForm.tsx
│   │   │   └── fields.tsx
│   │   ├── ui/                 # Reusable UI components
│   │   │   ├── Tilt.tsx
│   │   │   ├── SectionHeading.tsx
│   │   │   ├── Logo.tsx
│   │   │   ├── Socials.tsx
│   │   │   └── BrandIcons.tsx
│   │   │
│   │   └── [Section Components]
│   │       ├── Hero.tsx
│   │       ├── Intro.tsx
│   │       ├── About.tsx
│   │       ├── Skills.tsx
│   │       ├── Experience.tsx
│   │       ├── Services.tsx
│   │       ├── Tools.tsx
│   │       ├── AutomationWorkflow.tsx
│   │       ├── Projects.tsx
│   │       ├── WhyUs.tsx
│   │       ├── Process.tsx
│   │       ├── RoiCalculator.tsx
│   │       ├── Testimonials.tsx
│   │       ├── Contact.tsx
│   │       ├── HaseebBot.tsx   # AI assistant chat widget
│   │       ├── Navbar.tsx
│   │       ├── SideNav.tsx
│   │       └── Footer.tsx
│   │
│   └── lib/                    # Core logic & data
│       ├── profile.ts          # 🎯 Your info, skills, experience
│       ├── content.ts          # 🎯 Services, tools, process
│       ├── projects.ts         # 🎯 Project portfolio data
│       ├── site.ts             # 🎯 Site config, SEO
│       ├── emailjs.ts          # EmailJS integration
│       ├── hooks.ts            # Custom React hooks
│       ├── animations.ts       # Framer Motion presets
│       └── cn.ts               # Tailwind class merger
│
├── public/                     # Static assets
│   ├── haseeb.webp            # 🎯 Replace with your photo
│   ├── Haseeb_Afzal_CV.pdf    # 🎯 Your CV
│   ├── Haseeb_Afzal_Resume.pdf # 🎯 Your resume
│   ├── og-image.png           # Social media preview
│   ├── icon-192.png, icon-512.png  # PWA icons
│   ├── logos/                 # Tool & technology logos (SVG)
│   ├── projects/              # 🎯 Project thumbnails
│   └── videos/                # 🎯 Project demo videos
│
├── next.config.mjs            # Next.js config (static export)
├── tailwind.config.ts         # Tailwind theme & colors
├── tsconfig.json              # TypeScript config
├── package.json               # Dependencies & scripts
├── .env.local                 # 🎯 Local environment variables
├── .env.example               # Environment template
└── README.md                  # This file
```

🎯 = Files you should customize

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14.2.35 (App Router, Static Export)
- **UI Library:** React 18.3.1
- **3D Graphics:** React Three Fiber 8.18.0 + Three.js 0.185.1 + Drei 9.122.0
- **Animations:** Framer Motion 12.42.2
- **Styling:** Tailwind CSS 3.4.1
- **Icons:** Lucide React 1.27.0
- **Forms:** EmailJS Browser 4.4.1
- **Fonts:** Inter, Space Grotesk, Fraunces, JetBrains Mono (self-hosted via Fontsource)
- **Language:** TypeScript 5

---

## 📊 Build Output

After running `npm run build`, you'll see:

```
Route (app)                              Size     First Load JS
┌ ○ /                                    ~31 kB        ~189 kB
├ ○ /_not-found                          ~1 kB         ~89 kB
├ ○ /manifest.webmanifest                0 B              0 B
├ ○ /robots.txt                          0 B              0 B
└ ○ /sitemap.xml                         0 B              0 B

○ (Static) prerendered as static content
```

The entire site is pre-rendered as static HTML. No server needed.

**Output:**
- `out/` directory contains ~92 files
- Complete static site ready for CDN deployment
- All assets optimized and fingerprinted

---

## 🔒 Security & Privacy

- **No server-side code** — 100% static site
- **EmailJS** handles form submissions securely via HTTPS
- **Environment variables** are prefixed with `NEXT_PUBLIC_` (client-side safe)
- **No tracking scripts** — your visitors' privacy is respected
- **No external dependencies at runtime** — fonts and assets are self-hosted

---

## 🐛 Troubleshooting

### Build Fails

```powershell
# Clean install dependencies
Remove-Item -Path "node_modules" -Recurse -Force
Remove-Item -Path ".next" -Recurse -Force
npm ci
npm run build
```

### TypeScript Errors

```powershell
npx tsc --noEmit
```

### Forms Not Working

1. Check `.env.local` has all three EmailJS variables
2. Restart dev server after adding variables: `npm run dev`
3. Test with the EmailJS dashboard test tool first
4. Check browser console for error messages

### Cloudflare Deployment Fails

1. Ensure build command is exactly: `npm run build`
2. Ensure build output directory is exactly: `out`
3. Framework preset: **Next.js (Static HTML Export)**
4. Check build logs in Cloudflare dashboard for errors
5. Verify `next.config.mjs` has `output: 'export'`

### Videos Not Playing

- Ensure videos are in MP4 format with H.264 codec
- Maximum recommended size: 10 MB per video
- Use video compression tools if needed

---

## 📄 License

This portfolio is for personal use. Feel free to use the structure and components as inspiration for your own portfolio.

**Assets:** Replace all personal photos, videos, PDFs, and content with your own.

---

## 🤝 Credits

**Built by:** Haseeb Afzal  
**Tech Stack:** Next.js, React, Three.js, Tailwind CSS, Framer Motion  
**Hosting:** Cloudflare Pages (Free)  
**Email Service:** EmailJS (Free)  

---

## 📞 Contact

**Haseeb Afzal**  
Full Stack Developer & AI Engineer

- 📧 Email: haseebafzal99999@gmail.com
- 💼 LinkedIn: [linkedin.com/in/haseebafzal1](https://linkedin.com/in/haseebafzal1/)
- 🐙 GitHub: [github.com/haseebafzal9999](https://github.com/haseebafzal9999)
- 📱 Phone: +92 316 4000 345
- 📍 Location: Lahore, Pakistan

---

## 🎯 Next Steps

1. ✅ **Customize content** in `src/lib/profile.ts`, `src/lib/content.ts`, and `src/lib/projects.ts`
2. ✅ **Replace media files** in `public/` (photo, CV, project images/videos)
3. ✅ **Set up EmailJS** (5 minutes) for contact forms
4. ✅ **Push to GitHub** and deploy to Cloudflare Pages
5. ✅ **Update site URL** in environment variables after deployment
6. ✅ **Test everything** on the live site
7. ✅ **Share your portfolio** with the world!

---

**🚀 Ready to deploy? Push to GitHub and connect to Cloudflare Pages. Your free portfolio will be live in minutes!**

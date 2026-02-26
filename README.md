# TheGetNow 🚀

**Execute Growth. Now.**

Production-ready AI-powered website engine with unlimited dynamic pages, Supabase backend, admin panel, and multi-provider AI content generation.

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS, Framer Motion, GSAP, Lenis
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **AI**: OpenRouter, Gemini, Grok (with automatic fallback)
- **Deploy**: Vercel

---

## ⚡ Quick Start

### 1. Clone & Install
```bash
cd ai_project
npm install
```

### 2. Set Up Environment Variables
```bash
cp .env.example .env.local
```
Fill in your `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
OPENROUTER_API_KEY=your-openrouter-key      # Primary AI provider
GEMINI_API_KEY=your-gemini-key              # Fallback #1
GROK_API_KEY=your-grok-key                  # Fallback #2
NEXT_PUBLIC_ONESIGNAL_APP_ID=your-onesignal-id
NEXT_PUBLIC_SITE_URL=https://thegetnow.com
```

### 3. Set Up Supabase Database
1. Go to [Supabase](https://supabase.com) → Your Project → SQL Editor
2. Copy and run the contents of `supabase/schema.sql`
3. This creates all tables and RLS policies

### 4. Create Admin User
In Supabase → Authentication → Users, create a new user with your email and password. This user can log in at `/admin`.

### 5. Run Dev Server
```bash
npm run dev
```
Visit `http://localhost:3000`

---

## 🏗️ Project Structure

```
/app
  layout.tsx              # Root layout (Header, Footer, Providers)
  page.tsx                # Homepage
  sitemap.ts              # Auto-generated sitemap
  robots.ts               # SEO robots file
  /admin
    page.tsx              # Admin dashboard (protected)
    /login/page.tsx       # Admin login
    /components/
      PageTable.tsx       # CRUD table for pages
      BulkGenerator.tsx   # One-click 100+ page generator
  /services/[slug]        # Dynamic service pages
  /blog/[slug]            # Blog article pages
  /legal/[slug]           # Privacy, Terms, Cookies
  /contact                # Contact page
  /api/admin/pages        # Admin API routes

/components
  Header.tsx              # Sticky glassmorphism header
  MegaMenu.tsx            # 4-column animated mega menu
  Footer.tsx              # Dynamic footer
  DynamicRenderer.tsx     # Maps AI content → section components
  /sections/
    HeroSection.tsx       # Parallax hero with GSAP orbs
    TwoColumnSection.tsx  # Split content layout
    StatsSection.tsx      # Animated stat cards
    FeaturesGrid.tsx      # 3D tilt feature cards
    FAQSection.tsx        # Accordion FAQ
    TestimonialsSlider.tsx # Auto-playing testimonials

/config
  site.config.json        # Brand settings (name, email, colors, socials)
  menu.json               # Mega menu structure (40+ services)
  theme.json              # Design tokens

/lib
  supabase.ts             # Supabase client setup + TypeScript types
  ai-generator.ts         # Multi-provider AI engine (OpenRouter→Gemini→Grok)
  seo.ts                  # Metadata + JSON-LD generators
  page-generator.ts       # Bulk page generation logic

/supabase
  schema.sql              # Database tables + RLS policies
```

---

## 🤖 AI Content Engine

The AI engine generates structured page content with varying layouts:

- **`story`** — Narrative-driven, storytelling format
- **`grid`** — Feature grid with cards
- **`split`** — Two-column left/right layouts
- **`dark-ai`** — Dark futuristic AI aesthetic
- **`case-study`** — Results-first format
- **`minimal`** — Clean, stripped-back design

### Provider Priority
1. OpenRouter (primary — uses Gemini Flash)
2. Google Gemini (fallback #1)
3. Grok / xAI (fallback #2)
4. Deterministic template (always works, no API needed)

---

## 🔑 Admin Panel

Visit `/admin` — requires Supabase Auth login.

**Features:**
- View all pages with search
- Edit / delete individual pages
- **One-click bulk generate** all 40+ service pages with AI
- View contact form submissions
- Overview stats dashboard

---

## 📊 Database Tables

| Table | Purpose |
|-------|---------|
| `pages` | Dynamic service/landing pages |
| `blogs` | Blog articles |
| `contacts` | Contact form submissions |

---

## 🚀 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# Or use: vercel env add
```

---

## 📈 SEO Features

- Dynamic `generateMetadata()` per page
- Open Graph + Twitter Card
- JSON-LD structured data (Organization, Service, BreadcrumbList)
- Auto-generated sitemap at `/sitemap.xml`
- Robots.txt at `/robots.txt`

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary Orange | `#FF6A00` |
| Black | `#0A0A0A` |
| Surface | `#141414` |
| Font | Inter + Space Grotesk |

Utilities: `.glass`, `.text-gradient`, `.glow-orange`, `.grid-pattern`, `.section-padding`

---

## 📞 Support

- Email: hello@thegetnow.com
- WhatsApp: +1-800-GETNOW

Built with ❤️ + AI by TheGetNow

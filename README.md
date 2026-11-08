# QUINTECH TECHNOLOGIES - Corporate Website

> **Engineering the Future. Intelligence that Inspires.**

Premium, full-stack corporate website for QUINTECH TECHNOLOGIES — an innovation-driven technology company focused on AI, software development, and digital solutions.

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS 4 |
| **Animations** | Framer Motion |
| **Icons** | Lucide React |
| **Database** | Supabase PostgreSQL |
| **Auth** | Supabase Auth |
| **Storage** | Supabase Storage |
| **Email** | Resend |
| **Validation** | Zod |
| **Deployment** | Vercel |

## 📁 Project Structure

```
quintech-website/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx            # Homepage
│   │   ├── about/              # About Us
│   │   ├── services/           # Services
│   │   ├── solutions/          # Solutions
│   │   ├── products/           # Products
│   │   ├── projects/           # Projects portfolio
│   │   ├── team/               # Leadership & Team
│   │   ├── careers/            # Careers portal
│   │   ├── contact/            # Contact form
│   │   ├── admin/              # Admin dashboard
│   │   │   ├── login/          # Admin login
│   │   │   └── page.tsx        # Dashboard overview
│   │   ├── privacy-policy/     # Privacy Policy
│   │   ├── terms/              # Terms & Conditions
│   │   └── api/                # API routes
│   │       ├── contact/        # Contact form submission
│   │       ├── newsletter/     # Newsletter subscription
│   │       └── applications/   # Job applications
│   ├── components/
│   │   ├── layout/             # Header, Footer, ThemeProvider
│   │   ├── sections/           # Homepage & page sections
│   │   └── ui/                 # Reusable UI components
│   ├── config/                 # Company, navigation, services data
│   ├── lib/
│   │   ├── supabase/           # Supabase clients (browser, server, admin)
│   │   ├── email/              # Resend email integration
│   │   └── validations/        # Zod schemas
│   ├── types/                  # TypeScript type definitions
│   └── hooks/                  # Custom React hooks
├── supabase/
│   └── migrations/             # PostgreSQL migration SQL
├── public/                     # Static assets
└── .env.example                # Environment variables template
```

## 🛠 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account (for database, auth, storage)
- Resend account (for emails)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd quintech-website

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

### Environment Variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-only) |
| `NEXT_PUBLIC_SITE_URL` | Your site URL |
| `RESEND_API_KEY` | Resend API key for emails |
| `RESEND_FROM_EMAIL` | Email sender address |
| `ADMIN_NOTIFICATION_EMAIL` | Admin notification recipient |

## 🗄 Database Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** in your Supabase dashboard
3. Run the migration file: `supabase/migrations/001_initial_schema.sql`
4. This creates all 15 tables, RLS policies, indexes, and seeds the leadership team + BharatSetu AI project

### Database Tables
- `profiles` - User profiles
- `admin_users` - Admin role management
- `services` - Technology services
- `projects` & `project_images` - Portfolio projects
- `team_members` - Leadership & team
- `job_openings` & `job_applications` - Recruitment
- `contact_enquiries` & `enquiry_notes` - Contact management
- `website_content` & `site_settings` - CMS
- `media_assets` - File management
- `activity_logs` - Audit logs
- `newsletter_subscribers` - Newsletter

## 🔐 Authentication Setup

1. In Supabase Dashboard → Authentication → Settings, configure email auth
2. Create the first admin user via Supabase Auth
3. Add the user to the `admin_users` table with role `super_admin`

```sql
INSERT INTO admin_users (user_id, email, full_name, role)
VALUES ('<user-uuid>', 'admin@quintech.tech', 'Admin', 'super_admin');
```

## 📧 Email Setup

1. Sign up at [resend.com](https://resend.com)
2. Verify your domain or use their sandbox
3. Get your API key and add to `.env.local`

## 📦 Storage Setup

Create these Supabase Storage buckets:
- `logos` (public)
- `project-images` (public)
- `team-photos` (public)
- `website-images` (public)
- `resumes` (private)

## 🌐 Website Pages

| Page | Route | Status |
|------|-------|--------|
| Homepage | `/` | ✅ |
| About Us | `/about` | ✅ |
| Services | `/services` | ✅ |
| Solutions | `/solutions` | ✅ |
| Products | `/products` | ✅ |
| Projects | `/projects` | ✅ |
| Project Detail | `/projects/[slug]` | ✅ |
| Our Team | `/team` | ✅ |
| Careers | `/careers` | ✅ |
| Contact Us | `/contact` | ✅ |
| Admin Dashboard | `/admin` | ✅ |
| Admin Login | `/admin/login` | ✅ |
| Privacy Policy | `/privacy-policy` | ✅ |
| Terms & Conditions | `/terms` | ✅ |
| 404 Error | Custom | ✅ |
| 500 Error | Custom | ✅ |

## 🎨 Design System

- **Primary**: Midnight Navy / Black (`#0a0a0f`, `#0f172a`)
- **Secondary**: Electric Blue (`#2563eb`, `#3b82f6`)
- **Accent**: Cyan (`#06b6d4`, `#22d3ee`)
- **Supporting**: White, Silver (`#94a3b8`), Charcoal (`#1e293b`)
- **Font**: Geist (Sans & Mono)
- **Theme**: Dark mode default with light mode toggle

## 🏢 Leadership

- **Aditya Achanta** — Founder & Chairman
- **Satish Sirigirisetti** — Co-Founder & CEO
- **Bandi Damini** — Chief Strategy & Growth Officer (CSGO)

## 📋 Deployment (Vercel)

```bash
# Build for production
npm run build

# Start production server
npm start
```

1. Push to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

## 🔒 Security

- Zod validation on all forms
- Server-side authorization
- Supabase Row Level Security (RLS)
- Rate limiting on contact/application APIs
- Secure session management via middleware
- Private storage for resumes
- No hardcoded credentials

## 📊 SEO

- Page-specific titles and meta descriptions
- Open Graph tags
- Dynamic sitemap.xml
- robots.txt
- Semantic HTML
- Accessible forms (WCAG AA-oriented)

---

**© 2024 QUINTECH TECHNOLOGIES. All rights reserved.**

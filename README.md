# Nexora — Business Analytics Platform

A modern, full-stack SaaS landing page for a business intelligence platform. Built with Next.js 16, React 19, TypeScript, Tailwind CSS, and Three.js for 3D visualizations. Includes a backend API server (Elysia + Bun) with email integration.

---

## ✨ Features

### Frontend
- **3D Hero Section** — Interactive Three.js visualization with floating data elements
- **Responsive Design** — Mobile-first, works on all screen sizes
- **Smooth Animations** — Framer Motion page transitions and scroll animations
- **Sections**: Hero, Platform Workflow, Solutions, Pricing, About, Contact
- **Premium Design** — Midnight navy, violet, and cyan color system
- **Professional Footer** — Navigation, social links, legal links

### Backend
- **Elysia.js API** — Fast, type-safe backend on Bun
- **Contact Form Endpoint** — `POST /api/contact` with validation
- **Email Integration** — Nodemailer with Gmail SMTP (STARTTLS on port 587)
- **CORS Configured** — Ready for frontend integration
- **Health Check** — `GET /health` for monitoring

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| 3D Graphics | Three.js, React Three Fiber, @react-three/drei |
| Animations | Framer Motion |
| Icons | Lucide React |
| Backend | Elysia.js, Bun |
| Email | Nodemailer (Gmail SMTP) |
| Validation | Elysia/TypeBox |

---

## 📦 Project Structure

```
nexora-analytics/
├── src/
│   ├── app/
│   │   ├── globals.css       # Global styles & design system
│   │   ├── layout.tsx        # Root layout with fonts
│   │   └── page.tsx          # Main page (composes all sections)
│   └── components/
│       ├── layout/
│       │   ├── Navbar.tsx    # Responsive navigation
│       │   └── Footer.tsx    # Professional footer
│       └── sections/
│           ├── Hero.tsx            # Hero with 3D scene
│           ├── HeroScene.tsx       # Three.js visualization
│           ├── Platform.tsx        # 4-step workflow
│           ├── Solutions.tsx       # 6 solution cards
│           ├── Pricing.tsx         # 3-tier pricing
│           ├── About.tsx           # Mission & values
│           └── Contact.tsx         # Contact form
├── backend/
│   ├── src/
│   │   └── index.ts          # Elysia server with contact API
│   ├── .env                  # Backend environment (not committed)
│   ├── package.json
│   └── tsconfig.json
├── .env.local                # Frontend env (not committed)
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Bun** ≥ 1.1 (recommended) or Node.js ≥ 20
- Gmail account with App Password for email delivery

### Installation

```bash
# Clone and install frontend dependencies
cd nexora-analytics
bun install

# Install backend dependencies
cd backend
bun install
cd ..
```

### Environment Configuration

**Frontend** (`.env.local`):
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

**Backend** (`backend/.env`):
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CONTACT_RECEIVER=your-email@gmail.com
```

> ⚠️ **Never commit `.env` files**. They are gitignored.
> For Gmail: Enable 2FA → Generate App Password → Use as `SMTP_PASS`

### Development

**Terminal 1 — Frontend (port 3000):**
```bash
bun run dev
```

**Terminal 2 — Backend (port 3001):**
```bash
cd backend
bun run dev
```

Open http://localhost:3000

### Production Build

```bash
# Frontend
bun run build
bun run start

# Backend
cd backend
bun run start
```

---

## 📡 API Reference

### `POST /api/contact`

Submit a contact form enquiry.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@company.com",
  "company": "Acme Inc",
  "message": "We'd like to learn more about Nexora..."
}
```

**Validation:**
- `name`: 2–80 characters
- `email`: Valid email, max 254 chars
- `company`: Optional, max 120 chars
- `message`: 10–3000 characters

**Success Response (200):**
```json
{
  "success": true,
  "message": "Your message has been sent successfully."
}
```

**Error Response (500):**
```json
{
  "error": "Unable to send your message. Please try again later."
}
```

### `GET /health`

Health check endpoint.

**Response (200):**
```json
{
  "status": "ok",
  "service": "Nexora API"
}
```

---

## 🎨 Design System

### Colors
| Name | Hex | Usage |
|------|-----|-------|
| Background | `#070816` | Page background |
| Surface | `#101225` | Cards, forms |
| Surface Light | `#171a32` | Hover states |
| Primary (Violet) | `#8b5cf6` | Primary actions |
| Secondary (Cyan) | `#22d3ee` | Accents, highlights |
| Muted | `#9295b5` | Body text |
| Border | `rgba(255,255,255,0.09)` | Dividers |

### Utilities
- `.glass` — Frosted glass effect with backdrop blur
- `.gradient-text` — Violet → cyan gradient text
- `.gradient-border` — Gradient border
- `.glow-purple` / `.glow-cyan` — Colored box shadows

---

## ✅ Project Status

| Item | Status |
|------|--------|
| Frontend Build | ✅ Passing |
| Backend TypeCheck | ✅ Passing |
| Contact Form API | ✅ Working (Gmail SMTP) |
| Responsive Layout | ✅ Mobile & Desktop |
| Navigation Links | ✅ All functional |
| Footer | ✅ Added |
| Demo Data Labels | ✅ Added to all sections |
| Environment Security | ✅ .env gitignored |
| No Fake Functionality | ✅ Verified |

---

## 📋 Deployment Checklist

- [ ] Set production `NEXT_PUBLIC_API_URL` in hosting platform
- [ ] Configure backend environment variables on server
- [ ] Use App Password (not account password) for Gmail SMTP
- [ ] Set up reverse proxy (Nginx) for backend on port 3001
- [ ] Enable HTTPS for production
- [ ] Configure CORS origin to production domain
- [ ] Set up monitoring for `/health` endpoint

---

## 📄 License

MIT — Free for personal and commercial use.

---

## 🤝 Credits

Built with:
- [Next.js](https://nextjs.org)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [Framer Motion](https://www.framer.com/motion/)
- [Tailwind CSS](https://tailwindcss.com)
- [Elysia](https://elysiajs.com)
- [Bun](https://bun.sh)
- [Lucide Icons](https://lucide.dev)

---

**Nexora** — Turn Data Into Decisions.
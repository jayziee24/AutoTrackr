# 🚀 AutoTrackr - Smart Job Application Tracker

**AutoTrackr** automatically captures your job applications from any site and organizes them in one dashboard — no manual Excel updates, no lost follow-ups.

## 📋 Project Status

### ✅ Phase 1: Backend Foundation - COMPLETE
- [x] Database schema created
- [x] Supabase configured
- [x] API routes implemented (GET, POST, PATCH, DELETE)
- [x] Validation and error handling
- [x] Environment variables configured
- [x] All tests passing

### ⏳ Phase 2: Authentication - READY TO START
- [ ] NextAuth.js setup
- [ ] Google OAuth configuration
- [ ] Login page
- [ ] Protected routes

### ⏳ Phase 3: Frontend Integration - PENDING
- [ ] Connect frontend to API
- [ ] Replace mock data
- [ ] Implement CRUD operations

### ⏳ Phase 4: Browser Extension - PENDING
- [ ] Chrome extension setup
- [ ] LinkedIn detection
- [ ] Naukri detection

### ⏳ Phase 5: Polish & Deployment - PENDING
- [ ] UI/UX improvements
- [ ] Performance optimization
- [ ] Deploy to Vercel
- [ ] Publish Chrome extension

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm (or npm/yarn)
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd code
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your Supabase credentials
   ```

4. **Set up Supabase database**
   - Follow instructions in `SUPABASE_SETUP.md`
   - Run the SQL schema from `supabase/schema.sql`

5. **Start development server**
   ```bash
   pnpm dev
   ```

6. **Open your browser**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
code/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   └── applications/  # Application endpoints
│   ├── dashboard/         # Dashboard page
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── job-applications-table.tsx
│   ├── job-applications-kanban.tsx
│   └── add-application-dialog.tsx
├── lib/                  # Utilities and helpers
│   ├── supabase/         # Supabase client
│   ├── validations/      # Zod schemas
│   └── types/            # TypeScript types
├── supabase/             # Database schema
│   └── schema.sql        # SQL schema
└── public/               # Static assets
```

## 🔧 Technology Stack

- **Frontend:** Next.js 16, React 19, TypeScript
- **Styling:** Tailwind CSS, shadcn/ui
- **Backend:** Next.js API Routes
- **Database:** Supabase (PostgreSQL)
- **Authentication:** NextAuth.js (Phase 2)
- **Validation:** Zod
- **Deployment:** Vercel (planned)

## 📚 Documentation

- **[PRD.md](./PRD.md)** - Product Requirements Document
- **[SPRINT_PLAN.md](./SPRINT_PLAN.md)** - Detailed sprint plan
- **[SPRINT_CHECKLIST.md](./SPRINT_CHECKLIST.md)** - Quick reference checklist
- **[SUPABASE_SETUP.md](./SUPABASE_SETUP.md)** - Supabase setup instructions
- **[PHASE1_COMPLETE.md](./PHASE1_COMPLETE.md)** - Phase 1 completion guide
- **[PHASE1_TEST_RESULTS.md](./PHASE1_TEST_RESULTS.md)** - Test results and verification
- **[ENV_SETUP_COMPLETE.md](./ENV_SETUP_COMPLETE.md)** - Environment setup guide

## 🧪 Testing

### Test API Endpoints
```bash
# All endpoints return 401 until authentication is set up (Phase 2)
curl http://localhost:3000/api/applications
```

### Test Frontend
```bash
# Open in browser
open http://localhost:3000/dashboard
```

See [PHASE1_TEST_RESULTS.md](./PHASE1_TEST_RESULTS.md) for detailed test results.

## 🛠️ Development

### Available Scripts

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
```

### Code Structure

- **API Routes:** `app/api/applications/`
- **Components:** `components/`
- **Utilities:** `lib/`
- **Types:** `lib/types/`
- **Validations:** `lib/validations/`

## 🔐 Security

- Row Level Security (RLS) enabled on all database tables
- Authentication required for all API endpoints
- Environment variables kept secure (not committed to git)
- Input validation with Zod schemas

## 📊 Current Status

**Phase 1: Backend Foundation** ✅ COMPLETE
- All API routes implemented and tested
- Database schema ready
- Authentication checks working
- Error handling implemented

**Next:** Phase 2 - Authentication Setup

## 🤝 Contributing

This is an MVP project. See [PRD.md](./PRD.md) for project goals and requirements.

## 📝 License

[Your License Here]

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Database hosted on [Supabase](https://supabase.com/)

---

**Last Updated:** November 9, 2025  
**Status:** Phase 1 Complete - Ready for Phase 2


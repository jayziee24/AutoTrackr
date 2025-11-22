# 🧭 Product Requirements Document (PRD)

**Product:** AutoTrackr — Smart Job Application Tracker  
**Author:** Jason (Founder)  
**Version:** v1.0 (MVP)  
**Date:** November 2025  
**Goal:** Build and deploy a working MVP in < 3 weeks.

---

## 1. 🎯 Product Vision

AutoTrackr automatically captures your job applications from any site and organizes them in one dashboard — no manual Excel updates, no lost follow-ups.

Job seekers today waste time tracking applications manually across LinkedIn, Naukri, and other portals. AutoTrackr solves this by detecting "Apply" actions via a browser extension, logging them instantly, and displaying everything in a centralized dashboard.

**The MVP's north star metric:**  
👉 A user clicks "Apply" → the job appears on their dashboard in under 5 seconds.

---

## 2. 💡 Core Problem

**Primary user pain:**  
"I keep forgetting where I've applied and have to manually update spreadsheets."

**Why existing tools fail:**
- Require manual entry (Huntr, Teal)
- Don't auto-detect status updates
- Overcomplicated or paywalled

AutoTrackr focuses on automation first, everything else later.

---

## 3. 🧩 Target Users

| Segment | Description | Pain | Desired Outcome |
|---------|-------------|------|-----------------|
| 🎓 Students / Freshers | Applying to 20–100 internships or jobs | Tedious tracking | Automatically see all applications in one dashboard |
| 💼 Professionals / Job Switchers | Applying to selective jobs | Forgetting follow-ups | Stay organized without manual effort |
| 🏫 Placement Teams (Future) | Manage student applications centrally | Poor visibility | Central dashboard for all students |

---

## 4. 🪜 Product Goals (MVP Scope)

| Goal | Metric / KPI |
|------|--------------|
| Auto-capture job applications | ≥80% success rate across LinkedIn & Naukri |
| Enable users to view & update statuses easily | <10s average interaction time |
| Deploy live version for testing | 10+ friends onboarded |
| Gather actionable feedback | >70% say it saves time |

---

## 5. 🔑 Core Features (MVP v1)

| Feature | Description | Priority |
|---------|-------------|----------|
| Browser Extension (Chrome) | Detect "Apply" clicks or "Application submitted" pages and send job info (title, company, URL, date) to backend. | ⭐⭐⭐⭐ |
| Dashboard (Web App) | View applications in table + Kanban view (Applied / Interviewing / Offer / Rejected). | ⭐⭐⭐⭐ |
| Manual Add/Edit | For jobs applied manually or via referrals. | ⭐⭐⭐ |
| Notes Field | Add short notes like recruiter name or next step. | ⭐⭐ |
| Google OAuth Login | Allow users to log in securely without signup friction. | ⭐⭐⭐ |
| Backend API + DB | Store and serve user applications via REST APIs. | ⭐⭐⭐⭐ |

---

## 6. 🧱 Architecture Overview

**System Flow:**

```
[User clicks Apply on Job Site]
       ↓
[Browser Extension]
   Scrapes data → POST /api/applications
       ↓
[Backend Server]
   Saves data in DB → associates with userId
       ↓
[Frontend Dashboard]
   Fetches GET /api/applications → displays real-time updates
```

**Tech Stack Recommendation:**

| Layer | Tech Stack | Reason |
|-------|------------|--------|
| Frontend | Next.js + TailwindCSS + shadcn/ui | Fast, production-ready, AI-friendly |
| Backend | Node.js + Express + PostgreSQL (Supabase or Railway) | Simple REST APIs, easy to host |
| Auth | NextAuth (Google OAuth) | Seamless sign-in experience |
| Extension | Chrome Extension (Manifest v3) | Easiest for web scraping + event detection |
| Deployment | Vercel (frontend) + Render/Railway (backend) | 1-click deploy, free-tier friendly |
| Repo | GitHub | Integrates with AI coding tools |

---

## 7. 🧰 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/applications` | Create a job record<br>Body: `{ title, company, url, dateApplied, status }` |
| GET | `/api/applications` | Fetch all applications for a user<br>Auth required |
| PATCH | `/api/applications/:id` | Update status or notes |
| DELETE | `/api/applications/:id` | Delete record |

---

## 8. 🗄️ Data Schema

```javascript
Application {
  id: string,
  userId: string,
  title: string,
  company: string,
  url: string,
  dateApplied: Date,
  status: "Applied" | "Interviewing" | "Offer" | "Rejected",
  notes?: string,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 9. 🧩 Edge Cases to Handle

| Case | Risk | Handling |
|------|------|----------|
| Duplicate applications | Double entries from same site | Deduplicate using company + url hash |
| Failed API request | Data loss | Retry + localStorage backup |
| Different job portals | HTML structure mismatch | Start with LinkedIn + Naukri only |
| Unauthorized user access | Data leaks | Validate JWT/Google ID on each API call |
| Offline use | Lost logs | Queue events and sync on reconnect |

---

## 10. 🧠 "Good Enough" Definition (MVP)

✅ Chrome extension reliably captures jobs from at least 2 major sites  
✅ Dashboard shows all jobs in real-time  
✅ Status updates persist in DB  
✅ Deployed & used by 10–15 testers  
✅ Users report "I no longer need my Excel sheet"

---

## 11. 🚀 Post-MVP Roadmap

| Phase | Feature | Goal |
|-------|---------|------|
| v2 | Email parsing (auto status detection) | Update status when recruiter emails arrive |
| v2 | Follow-up reminders | Notify users after X days |
| v3 | Analytics dashboard | Success rate by site, time-to-response metrics |
| v3 | Resume match scoring | Suggest resume improvements |
| v4 | Mobile app | Companion iOS/Android version |
| v4 | Campus version | Multi-user dashboards for placement officers |

---

## 12. 📈 Success Metrics

| Metric | Target |
|--------|--------|
| Auto-capture success rate | ≥ 80% |
| Avg time saved per user/week | ≥ 30 minutes |
| Daily active users (DAU) among testers | ≥ 50% |
| Feedback rating ("useful") | ≥ 4/5 |
| First organic share | within 2 weeks |

---

## 13. 💬 Feedback & Validation Plan

**Test Group:** 10–20 friends/job seekers.

**Feedback Form:** Google Form with 5 key questions:
1. Was auto-capture reliable?
2. Did dashboard help you stay organized?
3. Which sites didn't work?
4. What's missing for you to ditch Excel/Notion?
5. Would you pay for this? (If yes, how much?)

---

## 14. 🧠 Recommended AI Tool for Building It

If your goal is speed + full-stack deployment:

- 🧩 **Vercel v0** — perfect for building a cohesive Next.js + API + UI stack.
- ⚙️ **Emergent** — great for backend scaffolding with auth & DB integration.
- 💜 **Lovable** — excels at building browser extensions + frontends simultaneously.

**✅ Suggested combo:**
- Frontend (Next.js + Auth + UI) → build in Vercel v0
- Backend (API + DB) → scaffold in Emergent
- Chrome Extension → generate via Lovable and connect to your backend API.

You can merge repos later under a single GitHub organization.

---

## 15. 🧩 Deliverables for AI Coding Assistant

When prompting an AI builder like Vercel v0 or Lovable, paste the following summary prompt:

> Build an MVP for "AutoTrackr" — a smart job application tracker.
> 
> **Components:**
> - Chrome extension that detects job applications (LinkedIn, Naukri) and sends them to a backend API.
> - Backend API with Node.js + Express + PostgreSQL for storing job data per user.
> - Frontend dashboard (Next.js + Tailwind + shadcn) with Google OAuth, table & Kanban views.
> 
> **Core flow:** "User applies for a job → extension logs it → backend saves it → dashboard displays instantly."
> 
> Deploy backend (Render/Railway), frontend (Vercel).
> 
> Use REST APIs and implement basic auth validation.
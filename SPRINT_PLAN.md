# 🚀 AutoTrackr Sprint Plan

**Timeline:** 3 weeks (15 working days)  
**Goal:** Deploy working MVP with core features

---

## 📊 Sprint Overview

| Phase   | Focus                | Duration | Status      |
| ------- | -------------------- | -------- | ----------- |
| Phase 1 | Backend Foundation   | 3-4 days | ✅ Complete |
| Phase 2 | Authentication       | 2-3 days | ⏳ Ready    |
| Phase 3 | Frontend Integration | 3-4 days | ⏳ Pending  |
| Phase 4 | Browser Extension    | 4-5 days | ⏳ Pending  |
| Phase 5 | Polish & Deployment  | 2-3 days | ⏳ Pending  |

---

## 🏗️ Phase 1: Backend Foundation

**Goal:** Set up database and core API endpoints  
**Duration:** 3-4 days  
**Dependencies:** None

### Tasks

#### 1.1 Database Setup (Day 1)

- [ ] **Task 1.1.1:** Set up Supabase project
  - Create account at supabase.com
  - Create new project
  - Note down project URL and anon key
- [ ] **Task 1.1.2:** Create database schema

  - Create `applications` table with columns:
    - `id` (uuid, primary key, default uuid_generate_v4())
    - `user_id` (uuid, foreign key to auth.users)
    - `title` (text, not null)
    - `company` (text, not null)
    - `url` (text)
    - `date_applied` (timestamp, default now())
    - `status` (text, not null, check constraint: 'applied'|'interviewing'|'offered'|'rejected')
    - `notes` (text)
    - `created_at` (timestamp, default now())
    - `updated_at` (timestamp, default now())
  - Create index on `user_id` for faster queries
  - Create index on `status` for filtering
  - Add trigger to update `updated_at` on row updates

- [ ] **Task 1.1.3:** Set up Row Level Security (RLS)
  - Enable RLS on `applications` table
  - Create policy: users can only see their own applications
  - Create policy: users can only insert their own applications
  - Create policy: users can only update their own applications
  - Create policy: users can only delete their own applications

#### 1.2 API Route Setup (Day 2)

- [ ] **Task 1.2.1:** Install and configure Supabase client

  - Install `@supabase/supabase-js` (if not already installed)
  - Create `lib/supabase/server.ts` for server-side client
  - Create `lib/supabase/client.ts` for client-side client
  - Set up environment variables (`.env.local`):
    - `NEXT_PUBLIC_SUPABASE_URL`
    - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
    - `SUPABASE_SERVICE_ROLE_KEY` (server-side only)

- [ ] **Task 1.2.2:** Create GET /api/applications endpoint

  - Create `app/api/applications/route.ts`
  - Fetch applications for authenticated user
  - Return applications sorted by `created_at` DESC
  - Handle errors and return appropriate status codes

- [ ] **Task 1.2.3:** Create POST /api/applications endpoint
  - Validate request body (title, company, status, url, notes)
  - Insert new application with user_id from session
  - Return created application
  - Handle validation errors

#### 1.3 API Route Completion (Day 3)

- [ ] **Task 1.3.1:** Create PATCH /api/applications/[id]/route.ts

  - Validate application belongs to user
  - Update allowed fields (status, notes, title, company, url)
  - Return updated application
  - Handle not found errors

- [ ] **Task 1.3.2:** Create DELETE /api/applications/[id]/route.ts

  - Validate application belongs to user
  - Delete application
  - Return success status
  - Handle not found errors

- [ ] **Task 1.3.3:** Add duplicate detection
  - Create helper function to check for duplicates
  - Use company + url hash (or title + company) for deduplication
  - Return error if duplicate found on POST
  - Add database unique constraint if needed

#### 1.4 Testing & Validation (Day 4)

- [ ] **Task 1.4.1:** Test all API endpoints with Postman/Thunder Client

  - Test GET (with and without auth)
  - Test POST with valid/invalid data
  - Test PATCH with valid/invalid data
  - Test DELETE
  - Verify RLS policies work correctly

- [ ] **Task 1.4.2:** Add request validation with Zod
  - Create `lib/validations/application.ts` with Zod schemas
  - Validate request bodies in all endpoints
  - Return clear error messages

---

## 🔐 Phase 2: Authentication

**Goal:** Implement Google OAuth login  
**Duration:** 2-3 days  
**Dependencies:** Phase 1 (database setup)

### Tasks

#### 2.1 NextAuth Setup (Day 1)

- [ ] **Task 2.1.1:** Install NextAuth.js

  - Install `next-auth@beta` (App Router compatible)
  - Install `@auth/supabase-adapter` for Supabase integration

- [ ] **Task 2.1.2:** Configure Google OAuth

  - Create Google OAuth credentials in Google Cloud Console
  - Add redirect URIs (localhost and production)
  - Store credentials in environment variables

- [ ] **Task 2.1.3:** Set up NextAuth API route
  - Create `app/api/auth/[...nextauth]/route.ts`
  - Configure Google provider
  - Set up Supabase adapter
  - Configure session strategy (JWT)
  - Set up callbacks for user creation

#### 2.2 Authentication UI (Day 2)

- [ ] **Task 2.2.1:** Create login page

  - Create `app/login/page.tsx`
  - Add "Sign in with Google" button
  - Add redirect to dashboard after login

- [ ] **Task 2.2.2:** Create auth utilities

  - Create `lib/auth.ts` with `getSession()` helper
  - Create `components/auth-guard.tsx` for protected routes
  - Add middleware to protect `/dashboard` route

- [ ] **Task 2.2.3:** Add user profile to dashboard
  - Display user email/name in dashboard header
  - Add "Sign out" button
  - Update layout to show auth status

#### 2.3 Session Management (Day 3)

- [ ] **Task 2.3.1:** Update API routes to use session

  - Modify all API routes to check for authenticated session
  - Extract user_id from session
  - Return 401 if not authenticated

- [ ] **Task 2.3.2:** Test authentication flow
  - Test login flow
  - Test protected routes
  - Test API authentication
  - Test logout flow

---

## 🔄 Phase 3: Frontend-Backend Integration

**Goal:** Connect frontend components to backend API  
**Duration:** 3-4 days  
**Dependencies:** Phase 1, Phase 2

### Tasks

#### 3.1 API Client Setup (Day 1)

- [ ] **Task 3.1.1:** Create API client utility

  - Create `lib/api/applications.ts` with API functions:
    - `getApplications()`
    - `createApplication(data)`
    - `updateApplication(id, data)`
    - `deleteApplication(id)`
  - Handle errors and loading states
  - Use fetch with proper headers

- [ ] **Task 3.1.2:** Update data types
  - Update `JobApplication` interface to match backend schema
  - Add `userId` field
  - Update status type to match backend
  - Add `notes` field

#### 3.2 Table View Integration (Day 2)

- [ ] **Task 3.2.1:** Connect JobApplicationsTable to API

  - Replace mock data with API call
  - Add loading state
  - Add error handling
  - Implement data fetching on mount

- [ ] **Task 3.2.2:** Implement delete functionality

  - Connect delete button to API
  - Optimistically update UI
  - Show error toast on failure
  - Refresh data after delete

- [ ] **Task 3.2.3:** Add status update functionality
  - Add dropdown to change status in table
  - Call PATCH API on status change
  - Update UI optimistically
  - Handle errors

#### 3.3 Kanban View Integration (Day 3)

- [ ] **Task 3.3.1:** Connect JobApplicationsKanban to API

  - Replace mock data with API call
  - Group applications by status
  - Add loading state
  - Handle empty states

- [ ] **Task 3.3.2:** Implement drag-and-drop (optional MVP)

  - Install `@dnd-kit/core` and `@dnd-kit/sortable`
  - Add drag handlers to cards
  - Update status on drop
  - Call API to update status
  - **Note:** Can skip for MVP, use click-to-change instead

- [ ] **Task 3.3.3:** Add delete functionality to Kanban
  - Add delete button to cards
  - Connect to API
  - Update UI after delete

#### 3.4 Add/Edit Dialog Integration (Day 4)

- [ ] **Task 3.4.1:** Connect AddApplicationDialog to API

  - Replace mock API call with real POST request
  - Add form validation with Zod
  - Show success/error toasts
  - Refresh data after successful add
  - Close dialog on success

- [ ] **Task 3.4.2:** Add Edit functionality

  - Create EditApplicationDialog component
  - Add edit button to table and kanban
  - Pre-populate form with existing data
  - Call PATCH API on submit
  - Refresh data after update

- [ ] **Task 3.4.3:** Add notes field
  - Add notes textarea to AddApplicationDialog
  - Add notes textarea to EditApplicationDialog
  - Display notes in table (tooltip or expandable)
  - Display notes in kanban cards

---

## 🔌 Phase 4: Browser Extension

**Goal:** Build Chrome extension to auto-capture job applications  
**Duration:** 4-5 days  
**Dependencies:** Phase 1, Phase 2, Phase 3

### Tasks

#### 4.1 Extension Setup (Day 1)

- [ ] **Task 4.1.1:** Create extension project structure

  - Create `extension/` directory in project root
  - Create `manifest.json` (Manifest v3)
  - Configure permissions (activeTab, storage, host permissions for job sites)
  - Set up content scripts

- [ ] **Task 4.1.2:** Create extension UI

  - Create popup HTML (`extension/popup.html`)
  - Create popup CSS and JS
  - Add "Connect Account" button
  - Add status indicator

- [ ] **Task 4.1.3:** Set up extension authentication
  - Implement OAuth flow in extension
  - Store access token in chrome.storage
  - Add token refresh logic
  - Create API client for extension

#### 4.2 LinkedIn Detection (Day 2)

- [ ] **Task 4.2.1:** Create LinkedIn content script

  - Create `extension/content-scripts/linkedin.js`
  - Detect "Easy Apply" button clicks
  - Detect "Application submitted" page
  - Extract job title, company, URL from page

- [ ] **Task 4.2.2:** Parse LinkedIn job data

  - Create parser for job title (from h1 or job title selector)
  - Create parser for company name
  - Extract job URL
  - Handle edge cases (missing data, different page layouts)

- [ ] **Task 4.2.3:** Test LinkedIn detection
  - Test on actual LinkedIn job pages
  - Test "Easy Apply" flow
  - Test manual apply detection
  - Handle different LinkedIn page structures

#### 4.3 Naukri Detection (Day 3)

- [ ] **Task 4.3.1:** Create Naukri content script

  - Create `extension/content-scripts/naukri.js`
  - Detect "Apply" button clicks
  - Detect application confirmation page
  - Extract job data from page

- [ ] **Task 4.3.2:** Parse Naukri job data

  - Create parser for job title
  - Create parser for company name
  - Extract job URL
  - Handle Naukri-specific page structure

- [ ] **Task 4.3.3:** Test Naukri detection
  - Test on actual Naukri job pages
  - Test apply flow
  - Handle edge cases

#### 4.4 Extension-Backend Integration (Day 4)

- [ ] **Task 4.4.1:** Create extension API client

  - Create `extension/api.js` with POST function
  - Send job data to `/api/applications` endpoint
  - Handle authentication headers
  - Handle errors and retries

- [ ] **Task 4.4.2:** Implement data sending

  - Send job data when application detected
  - Show notification on success
  - Show error notification on failure
  - Implement retry logic with exponential backoff

- [ ] **Task 4.4.3:** Add offline support
  - Queue failed requests in chrome.storage
  - Retry queued requests when online
  - Show queued items count in popup
  - Implement data deduplication

#### 4.5 Extension Polish (Day 5)

- [ ] **Task 4.5.1:** Add extension icons

  - Create extension icons (16x16, 48x48, 128x128)
  - Add icons to manifest
  - Update popup UI

- [ ] **Task 4.5.2:** Add user feedback

  - Show success toast when job captured
  - Show error message on failure
  - Add "View Dashboard" button in popup
  - Add settings page (optional)

- [ ] **Task 4.5.3:** Test end-to-end flow
  - Test complete flow: Apply → Extension captures → Dashboard shows
  - Test with multiple job sites
  - Test error scenarios
  - Measure capture time (target: <5 seconds)

---

## 🎨 Phase 5: Polish & Deployment

**Goal:** Final touches and deploy to production  
**Duration:** 2-3 days  
**Dependencies:** All previous phases

### Tasks

#### 5.1 UI/UX Improvements (Day 1)

- [ ] **Task 5.1.1:** Add loading states

  - Add skeleton loaders for table/kanban
  - Add loading spinners for actions
  - Improve empty states with helpful messages

- [ ] **Task 5.1.2:** Add error handling

  - Add error boundaries
  - Show user-friendly error messages
  - Add retry mechanisms
  - Log errors for debugging

- [ ] **Task 5.1.3:** Improve mobile responsiveness
  - Test on mobile devices
  - Adjust table for mobile (cards instead?)
  - Improve kanban layout for small screens
  - Test touch interactions

#### 5.2 Performance & Optimization (Day 2)

- [ ] **Task 5.2.1:** Optimize API calls

  - Implement data caching
  - Add request deduplication
  - Optimize database queries
  - Add pagination if needed (for large datasets)

- [ ] **Task 5.2.2:** Add real-time updates (optional)

  - Set up Supabase real-time subscriptions
  - Update UI when new applications arrive
  - Show notifications for new applications
  - **Note:** Can skip for MVP if time is tight

- [ ] **Task 5.2.3:** Add analytics
  - Set up Vercel Analytics (already installed)
  - Track key events (application added, status changed)
  - Monitor error rates
  - Track user engagement

#### 5.3 Deployment (Day 3)

- [ ] **Task 5.3.1:** Deploy frontend to Vercel

  - Connect GitHub repo to Vercel
  - Configure environment variables
  - Deploy to production
  - Test production build

- [ ] **Task 5.3.2:** Configure production Supabase

  - Set up production Supabase project (if separate)
  - Update RLS policies for production
  - Configure CORS for extension
  - Test database migrations

- [ ] **Task 5.3.3:** Publish Chrome extension

  - Create Chrome Web Store developer account
  - Prepare extension for submission
  - Write extension description
  - Submit for review
  - **Note:** Review can take 1-3 days, plan accordingly

- [ ] **Task 5.3.4:** Final testing
  - Test complete user flow in production
  - Test extension with production backend
  - Test authentication flow
  - Test all CRUD operations
  - Verify <5 second capture time

---

## 📋 Daily Checklist Template

Use this checklist each day to track progress:

### Morning Standup

- [ ] Review previous day's progress
- [ ] Identify blockers
- [ ] Set today's goals (pick 2-3 tasks)

### Development

- [ ] Complete selected tasks
- [ ] Test as you build
- [ ] Commit frequently with clear messages

### End of Day

- [ ] Test completed features
- [ ] Update task status
- [ ] Note any blockers or questions
- [ ] Plan next day's tasks

---

## 🚨 Risk Mitigation

| Risk                          | Impact | Mitigation                                           |
| ----------------------------- | ------ | ---------------------------------------------------- |
| Extension detection fails     | High   | Start with manual testing, add fallback manual entry |
| OAuth setup complexity        | Medium | Use NextAuth.js which handles most complexity        |
| Database schema changes       | Medium | Use migrations, test thoroughly before deploying     |
| Chrome extension review delay | Medium | Submit early, have manual install option ready       |
| API rate limiting             | Low    | Implement retry logic, monitor usage                 |

---

## ✅ MVP Definition (Revisited)

The MVP is complete when:

- [x] Frontend UI is built (✅ Done)
- [ ] Users can sign in with Google
- [ ] Users can manually add applications
- [ ] Users can view applications in table view
- [ ] Users can view applications in kanban view
- [ ] Users can update application status
- [ ] Users can delete applications
- [ ] Chrome extension captures LinkedIn applications
- [ ] Chrome extension captures Naukri applications
- [ ] Applications appear in dashboard within 5 seconds
- [ ] All data persists in database
- [ ] Application is deployed and accessible

---

## 📝 Notes

### Priority Order

1. **Must Have (MVP):** Phases 1-4 core functionality
2. **Should Have:** Phase 5 polish, drag-and-drop
3. **Nice to Have:** Real-time updates, analytics, mobile app

### Extension Development Tips

- Test extension in Chrome with "Load unpacked" during development
- Use Chrome DevTools for extension debugging
- Test on actual job sites, not just mock pages
- Handle different page layouts gracefully

### API Development Tips

- Use TypeScript for type safety
- Validate all inputs with Zod
- Return consistent error formats
- Log errors for debugging
- Use proper HTTP status codes

### Frontend Development Tips

- Use React Query or SWR for data fetching (optional)
- Implement optimistic updates for better UX
- Show loading states everywhere
- Handle errors gracefully
- Test on multiple browsers

---

## 🎯 Success Criteria

**Phase 1 Success:** All API endpoints work, database is set up, RLS is configured  
**Phase 2 Success:** Users can sign in with Google, sessions work, API is protected  
**Phase 3 Success:** Frontend displays real data, CRUD operations work  
**Phase 4 Success:** Extension captures jobs from LinkedIn and Naukri  
**Phase 5 Success:** App is deployed, extension is published, 10+ testers can use it

---

**Last Updated:** [Current Date]  
**Next Review:** After Phase 1 completion

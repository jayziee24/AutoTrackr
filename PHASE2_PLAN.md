# 🔐 Phase 2: Authentication - Implementation Plan

**Status:** 🚀 In Progress  
**Start Date:** [Current Date]  
**Goal:** Implement Google OAuth login with Supabase Auth  
**Duration:** 2-3 days

---

## 📋 Overview

Phase 2 focuses on implementing user authentication so that:

- Users can sign in with Google
- API endpoints work with authenticated users
- User data is properly isolated (RLS policies)
- Sessions are managed correctly
- Protected routes redirect to login

---

## ✅ Current State (Pre-Phase 2)

### Already Implemented ✅

- ✅ Login page (`app/login/page.tsx`) with Google OAuth button
- ✅ Auth guard component (`components/auth-guard.tsx`)
- ✅ Auth helpers (`lib/supabase/auth.ts`) with `requireAuth()` and `getAuthenticatedUser()`
- ✅ API routes using `requireAuth()` (returning 401 until auth is configured)
- ✅ Dashboard protected with `AuthGuard`
- ✅ Supabase client configured (server and client)

### What's Missing ⏳

- ⏳ Google OAuth provider configured in Supabase Dashboard
- ⏳ Google OAuth credentials (Client ID and Secret)
- ⏳ Environment variables for OAuth (if needed)
- ⏳ User profile display in dashboard
- ⏳ Sign out functionality
- ⏳ Testing of complete authentication flow

---

## 🎯 Phase 2 Goals

1. **Configure Google OAuth in Supabase**

   - Enable Google provider in Supabase Dashboard
   - Set up OAuth credentials
   - Configure redirect URLs

2. **Complete Authentication UI**

   - Verify login page works
   - Add user profile to dashboard
   - Add sign out button
   - Handle authentication states

3. **Test Authentication Flow**

   - Test login → dashboard redirect
   - Test API endpoints with authenticated users
   - Test logout flow
   - Test protected routes
   - Verify RLS policies work

4. **Session Management**
   - Verify sessions persist
   - Test session refresh
   - Handle expired sessions

---

## 📝 Task Breakdown

### Task 2.1: Google OAuth Configuration (Day 1)

#### 2.1.1: Set Up Google Cloud Console

- [ ] Create Google Cloud Project (or use existing)
- [ ] Enable Google+ API
- [ ] Create OAuth 2.0 credentials
- [ ] Configure OAuth consent screen
- [ ] Get Client ID and Client Secret

#### 2.1.2: Configure Supabase Google Provider

- [ ] Go to Supabase Dashboard → Authentication → Providers
- [ ] Enable Google provider
- [ ] Add Google Client ID
- [ ] Add Google Client Secret
- [ ] Configure redirect URLs:
  - `http://localhost:3000/auth/callback` (development)
  - `https://yourdomain.com/auth/callback` (production)

#### 2.1.3: Verify Supabase Auth Configuration

- [ ] Check that `auth.users` table exists
- [ ] Verify RLS policies reference `auth.uid()`
- [ ] Test that Supabase Auth is accessible

---

### Task 2.2: Authentication UI Enhancement (Day 1-2)

#### 2.2.1: Verify Login Page

- [ ] Test login page loads correctly
- [ ] Verify "Sign in with Google" button works
- [ ] Test redirect after login
- [ ] Handle login errors gracefully

#### 2.2.2: Add User Profile to Dashboard

- [ ] Get user data from Supabase session
- [ ] Display user name/email in dashboard header
- [ ] Add user avatar (if available)
- [ ] Create user profile component

#### 2.2.3: Add Sign Out Functionality

- [ ] Create sign out button
- [ ] Implement sign out handler
- [ ] Redirect to login after sign out
- [ ] Clear session properly

#### 2.2.4: Update Layout/Navigation

- [ ] Add user menu to navigation
- [ ] Show authentication status
- [ ] Handle loading states
- [ ] Improve auth guard UX

---

### Task 2.3: API Integration Testing (Day 2)

#### 2.3.1: Test API Endpoints with Auth

- [ ] Test GET `/api/applications` (should return user's applications)
- [ ] Test POST `/api/applications` (should create application for user)
- [ ] Test PATCH `/api/applications/[id]` (should update user's application)
- [ ] Test DELETE `/api/applications/[id]` (should delete user's application)
- [ ] Verify user isolation (can't access other users' data)

#### 2.3.2: Test RLS Policies

- [ ] Verify users can only see their own applications
- [ ] Verify users can only create applications for themselves
- [ ] Verify users can only update their own applications
- [ ] Verify users can only delete their own applications
- [ ] Test with multiple users (if possible)

#### 2.3.3: Error Handling

- [ ] Test expired sessions
- [ ] Test invalid tokens
- [ ] Test unauthorized access attempts
- [ ] Verify proper error messages

---

### Task 2.4: Frontend-Backend Integration (Day 2-3)

#### 2.4.1: Update API Client

- [ ] Verify `lib/api/applications.ts` handles auth
- [ ] Test API calls from frontend
- [ ] Handle authentication errors
- [ ] Add retry logic for expired tokens

#### 2.4.2: Connect Dashboard to Real Data

- [ ] Replace mock data with API calls
- [ ] Test data fetching on dashboard load
- [ ] Handle loading states
- [ ] Handle empty states

#### 2.4.3: Test Complete User Flow

- [ ] Login → View dashboard → See applications
- [ ] Add new application → See it appear
- [ ] Update application status → See change
- [ ] Delete application → See it removed
- [ ] Logout → Redirect to login

---

### Task 2.5: Documentation & Testing (Day 3)

#### 2.5.1: Create Test Plan

- [ ] Document test scenarios
- [ ] Create test checklist
- [ ] Document known issues
- [ ] Create troubleshooting guide

#### 2.5.2: Update Documentation

- [ ] Update README with auth setup
- [ ] Document Google OAuth setup process
- [ ] Create Phase 2 completion document
- [ ] Update environment variables guide

#### 2.5.3: Final Verification

- [ ] Complete end-to-end testing
- [ ] Verify all Phase 2 goals met
- [ ] Check for any edge cases
- [ ] Prepare for Phase 3

---

## 🔧 Technical Implementation Details

### Authentication Flow

```
1. User clicks "Sign in with Google" on /login
2. Supabase redirects to Google OAuth
3. User authorizes on Google
4. Google redirects back to Supabase callback
5. Supabase creates/updates user in auth.users
6. Supabase redirects to /dashboard
7. AuthGuard verifies session
8. Dashboard loads with user's data
```

### Session Management

- **Client-side:** Uses Supabase client with cookies
- **Server-side:** Uses Supabase server client with cookies
- **API Routes:** Use `requireAuth()` helper to get user
- **Protected Routes:** Use `AuthGuard` component

### User Data Flow

```
auth.users (Supabase)
  → user.id (UUID)
    → applications.user_id (foreign key)
      → RLS policies ensure isolation
```

---

## 🧪 Testing Checklist

### Authentication Tests

- [ ] User can sign in with Google
- [ ] User is redirected to dashboard after login
- [ ] User session persists across page refreshes
- [ ] User can sign out successfully
- [ ] Unauthenticated users are redirected to login
- [ ] Protected routes require authentication

### API Tests

- [ ] GET `/api/applications` returns user's applications
- [ ] POST `/api/applications` creates application for user
- [ ] PATCH `/api/applications/[id]` updates user's application
- [ ] DELETE `/api/applications/[id]` deletes user's application
- [ ] API returns 401 for unauthenticated requests
- [ ] Users cannot access other users' data

### UI Tests

- [ ] Login page displays correctly
- [ ] Dashboard shows user profile
- [ ] Sign out button works
- [ ] Loading states display correctly
- [ ] Error messages are user-friendly

---

## 📁 Files to Create/Modify

### Files to Create

- `PHASE2_COMPLETE.md` - Phase 2 completion summary
- `PHASE2_TEST_RESULTS.md` - Test results document

### Files to Modify

- `app/login/page.tsx` - Verify and enhance if needed
- `app/dashboard/page.tsx` - Add user profile display
- `components/auth-guard.tsx` - Verify and enhance if needed
- `lib/supabase/auth.ts` - Verify helpers work correctly
- `.env.local` - Add any needed OAuth variables (if required)

### Files to Verify

- `app/api/applications/route.ts` - Already uses `requireAuth()`
- `app/api/applications/[id]/route.ts` - Already uses `requireAuth()`
- `lib/supabase/server.ts` - Already configured
- `lib/supabase/client.ts` - Already configured

---

## 🚨 Known Issues & Considerations

### Supabase Auth vs NextAuth

- **Current Implementation:** Using Supabase Auth directly
- **Original Plan:** Was NextAuth.js
- **Decision:** Supabase Auth is simpler and already integrated
- **Impact:** No NextAuth.js dependency needed

### OAuth Redirect URLs

- Must match exactly in Google Cloud Console
- Must match exactly in Supabase Dashboard
- Development: `http://localhost:3000/auth/callback`
- Production: `https://yourdomain.com/auth/callback`

### Session Handling

- Supabase handles sessions via cookies automatically
- No manual token management needed
- Sessions refresh automatically

---

## ✅ Success Criteria

Phase 2 is complete when:

1. ✅ Users can sign in with Google
2. ✅ Users are redirected to dashboard after login
3. ✅ API endpoints return real data (not 401)
4. ✅ Users can only see their own applications
5. ✅ Users can sign out
6. ✅ Protected routes work correctly
7. ✅ All tests pass
8. ✅ Documentation is complete

---

## 🚀 Next Steps After Phase 2

Once Phase 2 is complete, we'll move to:

**Phase 3: Frontend-Backend Integration**

- Connect dashboard to real API data
- Replace mock data with API calls
- Implement CRUD operations in UI
- Add loading and error states

---

## 📚 Resources

- [Supabase Auth Documentation](https://supabase.com/docs/guides/auth)
- [Google OAuth Setup Guide](https://supabase.com/docs/guides/auth/social-login/auth-google)
- [Supabase RLS Policies](https://supabase.com/docs/guides/auth/row-level-security)

---

**Last Updated:** [Current Date]  
**Status:** 🚀 In Progress  
**Next Task:** Configure Google OAuth in Supabase Dashboard

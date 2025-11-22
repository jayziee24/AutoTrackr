# 🧪 Phase 2: Testing Checklist

Use this checklist to verify Phase 2 is fully complete before moving to Phase 3.

---

## ✅ Authentication Flow Tests

### Login
- [ ] Navigate to `http://localhost:3000/login`
- [ ] Click "Continue with Google"
- [ ] Sign in with Google account
- [ ] Verify redirect to `/dashboard`
- [ ] Verify user profile icon appears in top right

### User Profile
- [ ] Click user profile icon
- [ ] Verify dropdown shows:
  - [ ] User name or email
  - [ ] User email address
  - [ ] "Sign out" option
- [ ] Verify avatar displays (or initials fallback)

### Sign Out
- [ ] Click "Sign out" from user menu
- [ ] Verify redirect to `/login`
- [ ] Verify cannot access `/dashboard` directly
- [ ] Verify session is cleared

### Protected Routes
- [ ] While logged out, try to access `/dashboard`
- [ ] Verify redirect to `/login`
- [ ] After login, verify can access `/dashboard`

---

## 🔌 API Endpoint Tests

### Test While Logged In

#### GET /api/applications
- [ ] Open browser console (F12)
- [ ] While logged in, check Network tab
- [ ] Navigate to dashboard
- [ ] Verify API call to `/api/applications` returns 200 (not 401)
- [ ] Verify response contains `applications` array
- [ ] Check console for any errors

#### POST /api/applications
- [ ] Click "Add Application" button
- [ ] Fill in form:
  - Company: "Test Company"
  - Position: "Test Position"
  - Status: "applied"
- [ ] Submit form
- [ ] Verify success (no error message)
- [ ] Check Network tab - verify POST returns 200 or 201
- [ ] Verify application appears in dashboard

#### PATCH /api/applications/[id]
- [ ] If status update is available in UI, test it
- [ ] Or test via browser console:
  ```javascript
  fetch('/api/applications/YOUR_APP_ID', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: 'interviewing' })
  })
  ```
- [ ] Verify returns 200
- [ ] Verify update appears in UI

#### DELETE /api/applications/[id]
- [ ] Click delete button on an application
- [ ] Verify application is removed
- [ ] Check Network tab - verify DELETE returns 200 or 204
- [ ] Verify application disappears from dashboard

### Test While Logged Out

#### Unauthenticated Access
- [ ] Sign out
- [ ] Try to access `/api/applications` directly:
  ```bash
  curl http://localhost:3000/api/applications
  ```
- [ ] Verify returns 401 Unauthorized
- [ ] Verify error message is clear

---

## 🔒 User Data Isolation Tests

### RLS Policy Verification
- [ ] Create application as User A
- [ ] Sign out
- [ ] Sign in as User B (different Google account)
- [ ] Verify User B cannot see User A's applications
- [ ] Create application as User B
- [ ] Verify only User B's applications are visible

**Note:** If you only have one Google account, you can verify RLS by:
- Checking Supabase Dashboard → Table Editor
- Verifying `user_id` column matches your user ID
- Verifying you can only query your own data

---

## 🎨 Frontend Integration Tests

### Dashboard Loading
- [ ] Navigate to dashboard while logged in
- [ ] Verify applications load (or empty state if none)
- [ ] Check for loading spinner/skeleton
- [ ] Verify no console errors

### Add Application
- [ ] Click "Add Application"
- [ ] Fill form and submit
- [ ] Verify:
  - [ ] Dialog closes
  - [ ] Application appears in table/kanban
  - [ ] No error messages
  - [ ] Success feedback (if implemented)

### Delete Application
- [ ] Click delete on an application
- [ ] Verify:
  - [ ] Application removed from UI
  - [ ] No error messages
  - [ ] Confirmation (if implemented)

### Update Application
- [ ] If edit functionality exists, test it
- [ ] Verify changes persist
- [ ] Verify UI updates correctly

### Error Handling
- [ ] Test with invalid data
- [ ] Verify error messages display
- [ ] Verify app doesn't crash
- [ ] Verify can recover from errors

---

## 🐛 Common Issues & Solutions

### Issue: API Still Returns 401
**Solution:**
- Verify you're logged in (check user profile icon)
- Check browser console for errors
- Verify Supabase session cookie exists
- Try refreshing the page
- Check Network tab - verify cookies are sent with requests

### Issue: Applications Not Appearing
**Solution:**
- Check browser console for errors
- Verify API call succeeded (Network tab)
- Check API response format matches frontend expectations
- Verify RLS policies allow SELECT

### Issue: Can't Create Application
**Solution:**
- Check form validation
- Verify all required fields filled
- Check browser console for errors
- Verify API returns success
- Check RLS policies allow INSERT

### Issue: User Profile Not Showing
**Solution:**
- Verify you're logged in
- Check browser console for errors
- Verify Supabase client is configured
- Try refreshing the page

---

## ✅ Completion Criteria

Phase 2 is fully complete when:

- [x] Can log in with Google
- [x] Can sign out
- [x] User profile displays
- [ ] API endpoints return data (not 401)
- [ ] Can create applications
- [ ] Can view applications
- [ ] Can delete applications
- [ ] Can update applications (if UI supports it)
- [ ] User data is isolated (RLS working)
- [ ] No console errors
- [ ] All tests pass

---

## 📝 Test Results Template

```
Test Date: [Date]
Tester: [Your Name]

Authentication:
- Login: ✅ / ❌
- Sign Out: ✅ / ❌
- Protected Routes: ✅ / ❌

API Endpoints:
- GET: ✅ / ❌
- POST: ✅ / ❌
- PATCH: ✅ / ❌
- DELETE: ✅ / ❌

User Isolation:
- RLS Working: ✅ / ❌

Frontend:
- Dashboard Loads: ✅ / ❌
- Add Application: ✅ / ❌
- Delete Application: ✅ / ❌
- Update Application: ✅ / ❌

Issues Found:
[List any issues]

Ready for Phase 3: ✅ / ❌
```

---

**Last Updated:** [Current Date]  
**Use this checklist before moving to Phase 3**


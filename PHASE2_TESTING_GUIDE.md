# 🧪 Phase 2: Comprehensive Testing Guide

Use this guide to thoroughly test all Phase 2 functionality before moving to Phase 3.

---

## 📋 Pre-Testing Checklist

Before starting, make sure:
- [ ] Development server is running (`pnpm dev`)
- [ ] You're logged in (see user profile icon in top right)
- [ ] Browser console is open (F12)
- [ ] Network tab is open (F12 → Network)

---

## 🔐 Test 1: Authentication Flow

### 1.1 Login Test
- [ ] Navigate to `http://localhost:3000/login`
- [ ] Verify login page displays correctly
- [ ] Click "Continue with Google"
- [ ] Verify redirect to Google sign-in page
- [ ] Sign in with Google account
- [ ] Verify redirect back to `/dashboard`
- [ ] Verify no errors in console

**Expected Result:** ✅ Successfully logged in and redirected to dashboard

### 1.2 User Profile Test
- [ ] Verify user profile icon appears in top right of dashboard
- [ ] Click on user profile icon
- [ ] Verify dropdown menu appears with:
  - [ ] User name or email displayed
  - [ ] User email address shown
  - [ ] "Sign out" option visible
- [ ] Verify avatar displays (or initials fallback)

**Expected Result:** ✅ User profile displays correctly

### 1.3 Sign Out Test
- [ ] Click "Sign out" from user menu
- [ ] Verify redirect to `/login` page
- [ ] Try to access `/dashboard` directly (type in address bar)
- [ ] Verify redirect back to `/login`
- [ ] Verify session is cleared (no user data accessible)

**Expected Result:** ✅ Sign out works and routes are protected

### 1.4 Session Persistence Test
- [ ] Log in again
- [ ] Navigate to dashboard
- [ ] Refresh the page (F5 or Cmd+R)
- [ ] Verify you're still logged in
- [ ] Verify user profile still shows
- [ ] Verify applications still load

**Expected Result:** ✅ Session persists across page refreshes

---

## 🔌 Test 2: API Endpoints

### 2.1 GET /api/applications Test
- [ ] Open Network tab (F12 → Network)
- [ ] Navigate to dashboard
- [ ] Find request to `/api/applications`
- [ ] Click on it and check:
  - [ ] Status code is `200` (not `401`)
  - [ ] Response contains `applications` array
  - [ ] Response is valid JSON
- [ ] Check console for any errors

**Expected Result:** ✅ API returns 200 with applications array

### 2.2 POST /api/applications Test
- [ ] Click "Add Application" button
- [ ] Fill in form:
  - Company: "Test Company 1"
  - Position: "Software Engineer"
  - Status: "applied"
  - URL: (optional) "https://example.com/job"
- [ ] Click "Add Application"
- [ ] Check Network tab:
  - [ ] POST request to `/api/applications`
  - [ ] Status code is `200` or `201`
  - [ ] Response contains created application
- [ ] Verify:
  - [ ] No error message displayed
  - [ ] Dialog closes
  - [ ] Application appears in table immediately

**Expected Result:** ✅ Application created successfully and appears in dashboard

### 2.3 DELETE /api/applications/[id] Test
- [ ] Find an application in the table
- [ ] Click the trash/delete icon
- [ ] Check Network tab:
  - [ ] DELETE request to `/api/applications/[id]`
  - [ ] Status code is `200` or `204`
- [ ] Verify:
  - [ ] Application is removed from table
  - [ ] No error message
  - [ ] Count updates correctly

**Expected Result:** ✅ Application deleted successfully

### 2.4 Unauthenticated Access Test
- [ ] Sign out
- [ ] Open browser console
- [ ] Try to access API directly:
  ```javascript
  fetch('/api/applications', { credentials: 'include' })
    .then(r => r.json())
    .then(console.log)
  ```
- [ ] Verify response is `401 Unauthorized`
- [ ] Verify error message is clear

**Expected Result:** ✅ API correctly rejects unauthenticated requests

---

## 🎨 Test 3: UI Components

### 3.1 Dashboard Loading Test
- [ ] Log in and navigate to dashboard
- [ ] Verify:
  - [ ] Loading state shows (if any)
  - [ ] Applications load (or empty state)
  - [ ] No console errors
  - [ ] No network errors

**Expected Result:** ✅ Dashboard loads without errors

### 3.2 Empty State Test
- [ ] If you have no applications, verify:
  - [ ] Empty state message displays
  - [ ] Message is helpful: "No applications yet. Click 'Add Application' to get started!"
- [ ] If you have applications, verify they display correctly

**Expected Result:** ✅ Empty state shows helpful message

### 3.3 Add Application Dialog Test
- [ ] Click "Add Application" button
- [ ] Verify dialog opens
- [ ] Test form validation:
  - [ ] Try submitting with empty fields
  - [ ] Verify required field validation works
- [ ] Fill in all fields and submit
- [ ] Verify:
  - [ ] Dialog closes on success
  - [ ] Form resets
  - [ ] No errors displayed

**Expected Result:** ✅ Dialog works correctly with validation

### 3.4 Table View Test
- [ ] Verify table displays:
  - [ ] Company name
  - [ ] Position
  - [ ] Status badge (with correct color)
  - [ ] Applied date
  - [ ] Action buttons (delete, external link if URL exists)
- [ ] Test search functionality:
  - [ ] Type in search box
  - [ ] Verify applications filter correctly
  - [ ] Clear search and verify all show again

**Expected Result:** ✅ Table displays all data correctly and search works

### 3.5 View Toggle Test
- [ ] Click "Kanban" button
- [ ] Verify view switches to Kanban
- [ ] Click "Table" button
- [ ] Verify view switches back to Table

**Expected Result:** ✅ View toggle works correctly

---

## 🔒 Test 4: User Data Isolation (RLS)

### 4.1 Single User Test
- [ ] Add multiple applications
- [ ] Verify all your applications appear
- [ ] Verify you can see all of them
- [ ] Verify counts are correct

**Expected Result:** ✅ All your applications are visible

### 4.2 Multi-User Test (If Possible)
- [ ] Sign out
- [ ] Sign in with a different Google account
- [ ] Verify:
  - [ ] Cannot see previous user's applications
  - [ ] Only see your own applications
  - [ ] Can create applications for yourself
- [ ] Sign back in with first account
- [ ] Verify your applications are still there

**Expected Result:** ✅ Users can only see their own data

**Note:** If you only have one Google account, you can verify RLS by checking Supabase Dashboard → Table Editor and verifying `user_id` column matches your user ID.

---

## 🐛 Test 5: Error Handling

### 5.1 Network Error Test
- [ ] Open browser DevTools → Network tab
- [ ] Set to "Offline" mode
- [ ] Try to add an application
- [ ] Verify error message displays
- [ ] Set back to "Online"
- [ ] Verify can recover and add application

**Expected Result:** ✅ Errors are handled gracefully

### 5.2 Invalid Data Test
- [ ] Try to add application with invalid data
- [ ] Verify validation errors display
- [ ] Verify form doesn't submit invalid data

**Expected Result:** ✅ Validation prevents invalid submissions

### 5.3 API Error Test
- [ ] Check console for any API errors
- [ ] If errors occur, verify:
  - [ ] Error messages are user-friendly
  - [ ] App doesn't crash
  - [ ] Can recover from errors

**Expected Result:** ✅ Errors are handled without crashing

---

## 📊 Test 6: Data Refresh

### 6.1 Add and Refresh Test
- [ ] Add a new application
- [ ] Verify it appears immediately (no manual refresh needed)
- [ ] Refresh page (F5)
- [ ] Verify application still appears

**Expected Result:** ✅ Data refreshes automatically after add

### 6.2 Delete and Refresh Test
- [ ] Delete an application
- [ ] Verify it disappears immediately
- [ ] Refresh page
- [ ] Verify it's still gone

**Expected Result:** ✅ Data updates correctly after delete

---

## 🎯 Test 7: Edge Cases

### 7.1 Empty Fields Test
- [ ] Try adding application with only required fields
- [ ] Verify it works
- [ ] Try adding with all fields filled
- [ ] Verify it works

**Expected Result:** ✅ Both work correctly

### 7.2 Long Text Test
- [ ] Add application with very long company name
- [ ] Add application with very long position name
- [ ] Verify display handles long text correctly

**Expected Result:** ✅ Long text displays correctly (or truncates nicely)

### 7.3 Special Characters Test
- [ ] Add application with special characters in company/position
- [ ] Verify it saves and displays correctly

**Expected Result:** ✅ Special characters handled correctly

### 7.4 Date Handling Test
- [ ] Add application
- [ ] Verify date displays correctly
- [ ] Check if date is today's date (if not provided)

**Expected Result:** ✅ Dates display and default correctly

---

## ✅ Final Verification Checklist

Before considering Phase 2 complete, verify:

### Authentication
- [ ] Can log in with Google
- [ ] Can sign out
- [ ] Session persists
- [ ] Protected routes work

### API
- [ ] GET returns applications (200)
- [ ] POST creates applications (200/201)
- [ ] DELETE removes applications (200/204)
- [ ] Unauthenticated requests return 401

### UI
- [ ] Dashboard loads correctly
- [ ] Applications display in table
- [ ] Can add applications
- [ ] Can delete applications
- [ ] Data refreshes automatically
- [ ] Search works
- [ ] View toggle works

### Data
- [ ] Applications persist after refresh
- [ ] User data is isolated (RLS)
- [ ] No data loss
- [ ] Counts are accurate

### Errors
- [ ] No console errors
- [ ] No network errors
- [ ] Error messages are helpful
- [ ] App doesn't crash

---

## 📝 Test Results Template

```
Test Date: ___________
Tester: ___________

Authentication Tests:
- Login: ✅ / ❌
- Sign Out: ✅ / ❌
- Session Persistence: ✅ / ❌
- Protected Routes: ✅ / ❌

API Tests:
- GET /api/applications: ✅ / ❌
- POST /api/applications: ✅ / ❌
- DELETE /api/applications/[id]: ✅ / ❌
- Unauthenticated Access: ✅ / ❌

UI Tests:
- Dashboard Loading: ✅ / ❌
- Add Application: ✅ / ❌
- Delete Application: ✅ / ❌
- Search: ✅ / ❌
- View Toggle: ✅ / ❌

Data Tests:
- Data Refresh: ✅ / ❌
- Data Persistence: ✅ / ❌
- User Isolation: ✅ / ❌

Error Handling:
- Network Errors: ✅ / ❌
- Validation: ✅ / ❌
- Error Messages: ✅ / ❌

Issues Found:
[List any issues]

Overall Status: ✅ Ready for Phase 3 / ❌ Needs Fixes
```

---

## 🚨 Common Issues & Solutions

### Issue: Applications Not Appearing
**Check:**
- Are you logged in? (check user profile icon)
- Check Network tab - is API returning 200?
- Check console for errors
- Try refreshing the page

### Issue: Can't Add Application
**Check:**
- Are all required fields filled?
- Check Network tab - is POST request succeeding?
- Check console for validation errors
- Verify you're logged in

### Issue: Can't Delete Application
**Check:**
- Check Network tab - is DELETE request succeeding?
- Check console for errors
- Verify you're logged in
- Try refreshing and deleting again

### Issue: Session Not Persisting
**Check:**
- Are cookies enabled in browser?
- Check Application tab → Cookies for Supabase cookies
- Try signing out and signing in again
- Clear browser cache and try again

---

## 🎉 Success Criteria

Phase 2 testing is complete when:

- ✅ All authentication tests pass
- ✅ All API tests pass
- ✅ All UI tests pass
- ✅ Data isolation verified
- ✅ Error handling works
- ✅ No critical bugs found

**Once all tests pass, you're ready for Phase 3!** 🚀

---

**Last Updated:** [Current Date]  
**Use this guide to thoroughly test Phase 2 before moving forward**


# 🔍 Quick API Verification Guide

Since Google OAuth is working, let's verify the API endpoints are returning data.

---

## ✅ Quick Test (2 minutes)

### Step 1: Check Dashboard
1. Make sure you're logged in (you should see your profile icon in top right)
2. Open browser console (F12 → Console tab)
3. Navigate to dashboard: `http://localhost:3000/dashboard`
4. Look for any errors in console

### Step 2: Check Network Tab
1. Open Network tab (F12 → Network)
2. Refresh the dashboard page
3. Look for a request to `/api/applications`
4. Click on it and check:
   - **Status:** Should be `200` (not `401`)
   - **Response:** Should show JSON with `applications` array

### Step 3: Test Creating an Application
1. Click "Add Application" button
2. Fill in:
   - Company: "Test Company"
   - Position: "Software Engineer"
   - Status: "applied"
3. Click "Add" or "Submit"
4. Check:
   - ✅ No error message
   - ✅ Application appears in dashboard
   - ✅ Network tab shows POST request succeeded (200/201)

---

## 🐛 If API Still Returns 401

### Check 1: Verify You're Logged In
- Look for user profile icon in top right of dashboard
- If you don't see it, you're not logged in
- Solution: Go to `/login` and sign in again

### Check 2: Verify Session Cookie
1. Open DevTools (F12)
2. Go to Application tab → Cookies
3. Look for cookies starting with `sb-` (Supabase cookies)
4. If missing, session might not be set
5. Solution: Sign out and sign in again

### Check 3: Check Browser Console
- Look for any errors
- Common issues:
  - CORS errors → Check Supabase URL
  - Network errors → Check internet connection
  - Auth errors → Sign out and sign in again

### Check 4: Verify Supabase Configuration
- Check `.env.local` has correct values:
  ```
  NEXT_PUBLIC_SUPABASE_URL=your_url
  NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
  ```
- Restart dev server after changing env vars:
  ```bash
  # Stop server (Ctrl+C)
  pnpm dev
  ```

---

## ✅ Expected Behavior

### When Logged In:
- ✅ Dashboard loads without errors
- ✅ API calls return `200` status
- ✅ Can see applications (or empty state)
- ✅ Can create new applications
- ✅ Can delete applications

### When Logged Out:
- ✅ Redirected to `/login`
- ✅ API calls return `401` status
- ✅ Cannot access dashboard

---

## 🧪 Manual API Test

If you want to test the API directly:

### While Logged In:
1. Open browser console (F12)
2. Run this:
   ```javascript
   fetch('/api/applications', { credentials: 'include' })
     .then(r => r.json())
     .then(console.log)
     .catch(console.error)
   ```
3. Should return: `{ applications: [...] }`
4. If you get `{ error: "Unauthorized" }`, you're not logged in

### Create Application:
```javascript
fetch('/api/applications', {
  method: 'POST',
  credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: "Test Position",
    company: "Test Company",
    status: "applied"
  })
})
  .then(r => r.json())
  .then(console.log)
  .catch(console.error)
```

---

## ✅ Success Indicators

You'll know everything is working when:

1. ✅ Can log in with Google
2. ✅ Dashboard shows your profile icon
3. ✅ Can see applications (or empty state)
4. ✅ Can add new applications
5. ✅ Applications appear in dashboard
6. ✅ No console errors
7. ✅ Network requests return 200 (not 401)

---

## 🚀 Next Steps

Once API is verified:
1. ✅ Test creating applications
2. ✅ Test deleting applications
3. ✅ Test updating applications (if UI supports it)
4. ✅ Verify user data isolation
5. ✅ Move to Phase 3 completion

---

**Quick Status Check:**
- [ ] API returns 200 (not 401) when logged in
- [ ] Can create applications
- [ ] Applications appear in dashboard
- [ ] Can delete applications
- [ ] No console errors

If all checked, you're ready for Phase 3! 🎉


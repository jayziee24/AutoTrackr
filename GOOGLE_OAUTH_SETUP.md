# 🔐 Google OAuth Setup Guide

This guide will walk you through setting up Google OAuth authentication for AutoTrackr using Supabase.

---

## 📋 Prerequisites

- ✅ Supabase project created
- ✅ Supabase project URL and keys available
- ✅ Google account (for creating OAuth credentials)

---

## Step 1: Create Google OAuth Credentials

### 1.1 Go to Google Cloud Console

1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Sign in with your Google account
3. Create a new project or select an existing one:
   - Click the project dropdown at the top
   - Click "New Project"
   - Enter project name: "AutoTrackr" (or your preferred name)
   - Click "Create"

### 1.2 Enable Google+ API

1. In the Google Cloud Console, go to **APIs & Services** → **Library**
2. Search for "Google+ API" or "Google Identity Services API"
3. Click on it and click **Enable**

**Note:** Google+ API is being deprecated, but you can also use:

- **Google Identity Services API** (recommended for new projects)
- Or just proceed with OAuth consent screen setup

### 1.3 Configure OAuth Consent Screen

1. Go to **APIs & Services** → **OAuth consent screen**
2. Select **External** (unless you have a Google Workspace)
3. Click **Create**
4. Fill in the required information:
   - **App name:** AutoTrackr
   - **User support email:** Your email
   - **Developer contact information:** Your email
5. Click **Save and Continue**
6. On **Scopes** page, click **Save and Continue** (no scopes needed for basic auth)
7. On **Test users** page (if in testing mode), add your email, then click **Save and Continue**
8. Review and click **Back to Dashboard**

### 1.4 Create OAuth 2.0 Credentials

1. Go to **APIs & Services** → **Credentials**
2. Click **+ Create Credentials** → **OAuth client ID**
3. Select **Web application** as the application type
4. Fill in the details:
   - **Name:** AutoTrackr Web Client
   - **Authorized JavaScript origins:**
     - `http://localhost:3000` (for development)
     - `https://yourdomain.com` (for production - add when deploying)
   - **Authorized redirect URIs:**
     - `https://YOUR_SUPABASE_PROJECT_REF.supabase.co/auth/v1/callback`
     - Replace `YOUR_SUPABASE_PROJECT_REF` with your actual Supabase project reference
     - Example: `https://kwkppyizpkbiclmhdfda.supabase.co/auth/v1/callback`
5. Click **Create**
6. **IMPORTANT:** Copy the **Client ID** and **Client Secret**
   - You'll need these in the next step
   - Keep them secure!

---

## Step 2: Configure Supabase Google Provider

### 2.1 Go to Supabase Dashboard

1. Visit [Supabase Dashboard](https://app.supabase.com/)
2. Sign in and select your project

### 2.2 Enable Google Provider

1. Go to **Authentication** → **Providers**
2. Find **Google** in the list
3. Click to expand Google settings
4. Toggle **Enable Google provider** to ON

### 2.3 Add OAuth Credentials

1. Enter your **Google Client ID** (from Step 1.4)
2. Enter your **Google Client Secret** (from Step 1.4)
3. Click **Save**

### 2.4 Verify Redirect URL

Supabase will automatically use:

```
https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback
```

Make sure this exact URL is added to your Google OAuth redirect URIs (Step 1.4).

---

## Step 3: Test the Setup

### 3.1 Test Login Flow

1. Start your development server:

   ```bash
   pnpm dev
   ```

2. Navigate to `http://localhost:3000/login`

3. Click **"Continue with Google"**

4. You should be redirected to Google's sign-in page

5. After signing in, you should be redirected back to your dashboard

6. Verify you're logged in:
   - Check the user profile icon in the top right
   - You should see your email/name

### 3.2 Test API Endpoints

Once logged in, test that API endpoints work:

```bash
# Get your session token (you'll need to extract this from browser cookies)
# Or test via the frontend dashboard

# The API should now return your applications instead of 401
```

---

## Step 4: Production Setup

### 4.1 Update Google OAuth Credentials

1. Go back to Google Cloud Console → **Credentials**
2. Edit your OAuth client
3. Add production URLs:
   - **Authorized JavaScript origins:**
     - `https://yourdomain.com`
   - **Authorized redirect URIs:**
     - `https://YOUR_SUPABASE_PROJECT_REF.supabase.co/auth/v1/callback`
     - (Same as development - Supabase handles both)

### 4.2 Update Supabase Settings

1. In Supabase Dashboard → **Authentication** → **URL Configuration**
2. Add your production site URL to **Site URL**
3. Add your production domain to **Redirect URLs** if needed

### 4.3 Publish OAuth Consent Screen

1. In Google Cloud Console → **OAuth consent screen**
2. If still in "Testing" mode, click **Publish App**
3. This makes your app available to all users (not just test users)

---

## 🔍 Troubleshooting

### Issue: "redirect_uri_mismatch" Error

**Solution:**

- Verify the redirect URI in Google Cloud Console exactly matches:
  - `https://YOUR_SUPABASE_PROJECT_REF.supabase.co/auth/v1/callback`
- Make sure there are no trailing slashes or typos
- The Supabase project reference is in your Supabase Dashboard URL

### Issue: "access_denied" Error

**Solution:**

- Check that your email is added as a test user (if app is in testing mode)
- Verify OAuth consent screen is configured correctly
- Check that Google+ API or Identity Services API is enabled

### Issue: Login Redirects but No Session

**Solution:**

- Check browser console for errors
- Verify Supabase environment variables are set correctly
- Check that cookies are enabled in your browser
- Verify Supabase client is configured correctly

### Issue: 401 Unauthorized on API Calls

**Solution:**

- Make sure you're logged in (check user profile icon)
- Verify session is being sent with requests
- Check that `requireAuth()` is working in API routes
- Verify RLS policies are set up correctly

---

## 📝 Quick Reference

### Google Cloud Console URLs

- **Dashboard:** https://console.cloud.google.com/
- **OAuth Consent Screen:** APIs & Services → OAuth consent screen
- **Credentials:** APIs & Services → Credentials

### Supabase Dashboard URLs

- **Dashboard:** https://app.supabase.com/
- **Authentication:** Authentication → Providers
- **URL Configuration:** Authentication → URL Configuration

### Important URLs to Remember

1. **Supabase Auth Callback URL:**

   ```
   https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback
   ```

2. **Development Site URL:**

   ```
   http://localhost:3000
   ```

3. **Production Site URL:**
   ```
   https://yourdomain.com
   ```

---

## ✅ Verification Checklist

- [ ] Google Cloud project created
- [ ] OAuth consent screen configured
- [ ] OAuth 2.0 credentials created
- [ ] Redirect URI added to Google credentials
- [ ] Google provider enabled in Supabase
- [ ] Client ID and Secret added to Supabase
- [ ] Login flow tested successfully
- [ ] User profile appears in dashboard
- [ ] API endpoints return data (not 401)
- [ ] Sign out works correctly

---

## 🚀 Next Steps

Once Google OAuth is configured:

1. ✅ Test the complete authentication flow
2. ✅ Verify API endpoints work with authenticated users
3. ✅ Test user data isolation (RLS policies)
4. ✅ Move to Phase 3: Frontend-Backend Integration

---

**Last Updated:** [Current Date]  
**Status:** Ready for setup

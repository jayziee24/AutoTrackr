# 🗄️ Supabase Setup Instructions

Follow these steps to set up your Supabase database for AutoTrackr.

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in project details:
   - **Name:** AutoTrackr (or your preferred name)
   - **Database Password:** Choose a strong password (save this!)
   - **Region:** Choose closest to your users
   - **Pricing Plan:** Free tier is sufficient for MVP
5. Click "Create new project"
6. Wait for project to be provisioned (2-3 minutes)

## Step 2: Get API Credentials

1. Go to **Project Settings** (gear icon in sidebar)
2. Click **API** in the settings menu
3. Copy the following values:
   - **Project URL** (e.g., `https://xxxxxxxxxxxxx.supabase.co`)
   - **anon/public key** (starts with `eyJ...`)
   - **service_role key** (starts with `eyJ...`) - Keep this secret!

## Step 3: Run Database Schema

1. Go to **SQL Editor** in the Supabase dashboard
2. Click **New Query**
3. Open the file `supabase/schema.sql` from this project
4. Copy and paste the entire SQL into the editor
5. Click **Run** (or press Cmd/Ctrl + Enter)
6. Verify the table was created:
   - Go to **Table Editor**
   - You should see the `applications` table
   - Check that RLS is enabled (should show a lock icon)

## Step 4: Configure Environment Variables

1. Copy `.env.local.example` to `.env.local`:

   ```bash
   cp .env.local.example .env.local
   ```

2. Open `.env.local` and fill in your Supabase credentials:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   SUPABASE_SERVICE_ROLE_KEY=eyJ...
   ```

3. **Important:** Never commit `.env.local` to git (it's already in `.gitignore`)

## Step 5: Verify Setup

1. Start your development server:

   ```bash
   pnpm dev
   ```

2. The API routes should now be able to connect to Supabase
3. You can test the API endpoints once authentication is set up (Phase 2)

## Troubleshooting

### "relation 'applications' does not exist"

- Make sure you ran the SQL schema in Step 3
- Check the SQL Editor for any errors

### "permission denied for table applications"

- Verify Row Level Security (RLS) policies are created
- Check that the `auth.users` table exists (it's created automatically by Supabase)

### "Invalid API key"

- Double-check your environment variables
- Make sure you're using the correct keys (anon key for client, service role for server)
- Restart your development server after changing environment variables

### Connection Issues

- Check that your Supabase project is active (not paused)
- Verify your internet connection
- Check Supabase status page: https://status.supabase.com

## Next Steps

After completing this setup:

1. ✅ Database schema is created
2. ✅ RLS policies are configured
3. ✅ Environment variables are set
4. ⏭️ Move to Phase 2: Authentication setup

## Useful Supabase Dashboard Links

- **Table Editor:** View and edit data
- **SQL Editor:** Run custom queries
- **Authentication:** Manage users (will be used in Phase 2)
- **API Docs:** View auto-generated API documentation
- **Logs:** Debug issues and monitor queries

## Database Schema Overview

The `applications` table has the following structure:

- `id` - Unique identifier (UUID)
- `user_id` - Foreign key to auth.users
- `title` - Job title
- `company` - Company name
- `url` - Job posting URL (optional)
- `date_applied` - When the application was submitted
- `status` - One of: applied, interviewing, offered, rejected
- `notes` - Additional notes (optional)
- `created_at` - Record creation timestamp
- `updated_at` - Last update timestamp (auto-updated)

Row Level Security ensures users can only access their own applications.

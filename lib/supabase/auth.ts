import { createClient } from './server'
import { NextResponse } from 'next/server'

/**
 * Get the authenticated user from Supabase session
 * Returns null if not authenticated
 */
export async function getAuthenticatedUser() {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    return null
  }

  return user
}

/**
 * Require authentication - returns user or returns error response
 * Use this in API routes that require authentication
 */
export async function requireAuth(): Promise<{ user: any; error: null } | { user: null; error: NextResponse }> {
  const user = await getAuthenticatedUser()

  if (!user) {
    return {
      user: null,
      error: NextResponse.json(
        { error: 'Unauthorized', message: 'Authentication required' },
        { status: 401 }
      ),
    }
  }

  return { user, error: null }
}


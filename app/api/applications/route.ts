import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { requireAuth } from '@/lib/supabase/auth'
import { createApplicationSchema } from '@/lib/validations/application'

// GET /api/applications - Fetch all applications for the authenticated user
export async function GET(request: NextRequest) {
  try {
    const authResult = await requireAuth()
    if (authResult.error) {
      return authResult.error
    }
    const user = authResult.user
    const supabase = await createClient()

    // Query applications for the authenticated user
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching applications:', error)
      return NextResponse.json(
        { error: 'Failed to fetch applications', message: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({ applications: data || [] }, { status: 200 })
  } catch (error) {
    console.error('Unexpected error in GET /api/applications:', error)
    return NextResponse.json(
      { error: 'Internal server error', message: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}

// POST /api/applications - Create a new application
export async function POST(request: NextRequest) {
  try {
    const authResult = await requireAuth()
    if (authResult.error) {
      return authResult.error
    }
    const user = authResult.user
    const supabase = await createClient()

    // Parse and validate request body
    const body = await request.json()
    const validationResult = createApplicationSchema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        {
          error: 'Validation error',
          details: validationResult.error.errors,
        },
        { status: 400 }
      )
    }

    const data = validationResult.data

    // Check for duplicates (same user, company, and URL)
    if (data.url) {
      const { data: existing } = await supabase
        .from('applications')
        .select('id')
        .eq('user_id', user.id)
        .eq('company', data.company)
        .eq('url', data.url)
        .single()

      if (existing) {
        return NextResponse.json(
          {
            error: 'Duplicate application',
            message: 'An application for this job already exists',
          },
          { status: 409 }
        )
      }
    }

    // Insert new application
    const { data: application, error } = await supabase
      .from('applications')
      .insert({
        user_id: user.id,
        title: data.title,
        company: data.company,
        url: data.url || null,
        status: data.status,
        notes: data.notes || null,
        date_applied: data.dateApplied ? new Date(data.dateApplied).toISOString() : new Date().toISOString(),
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating application:', error)
      
      // Handle duplicate key error
      if (error.code === '23505') {
        return NextResponse.json(
          {
            error: 'Duplicate application',
            message: 'An application for this job already exists',
          },
          { status: 409 }
        )
      }

      return NextResponse.json(
        { error: 'Failed to create application', message: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({ application }, { status: 201 })
  } catch (error) {
    console.error('Unexpected error in POST /api/applications:', error)
    return NextResponse.json(
      { error: 'Internal server error', message: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}


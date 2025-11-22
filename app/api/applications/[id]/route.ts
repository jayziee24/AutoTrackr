import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { requireAuth } from '@/lib/supabase/auth'
import { updateApplicationSchema } from '@/lib/validations/application'

// PATCH /api/applications/[id] - Update an application
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } | Promise<{ id: string }> }
) {
  try {
    const authResult = await requireAuth()
    if (authResult.error) {
      return authResult.error
    }
    const user = authResult.user
    const supabase = await createClient()
    const resolvedParams = params instanceof Promise ? await params : params
    const applicationId = resolvedParams.id

    // Verify the application exists and belongs to the user
    const { data: existing, error: fetchError } = await supabase
      .from('applications')
      .select('id, user_id')
      .eq('id', applicationId)
      .single()

    if (fetchError || !existing) {
      return NextResponse.json(
        { error: 'Application not found' },
        { status: 404 }
      )
    }

    if (existing.user_id !== user.id) {
      return NextResponse.json(
        { error: 'Forbidden', message: 'You do not have permission to update this application' },
        { status: 403 }
      )
    }

    // Parse and validate request body
    const body = await request.json()
    const validationResult = updateApplicationSchema.safeParse({
      ...body,
      id: applicationId,
    })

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

    // Build update object (only include provided fields)
    const updateData: Record<string, any> = {}
    if (data.title !== undefined) updateData.title = data.title
    if (data.company !== undefined) updateData.company = data.company
    if (data.url !== undefined) updateData.url = data.url || null
    if (data.status !== undefined) updateData.status = data.status
    if (data.notes !== undefined) updateData.notes = data.notes || null
    if (data.dateApplied !== undefined) {
      updateData.date_applied = new Date(data.dateApplied).toISOString()
    }

    // Update the application
    const { data: application, error: updateError } = await supabase
      .from('applications')
      .update(updateData)
      .eq('id', applicationId)
      .eq('user_id', user.id) // Double-check user ownership
      .select()
      .single()

    if (updateError) {
      console.error('Error updating application:', updateError)
      return NextResponse.json(
        { error: 'Failed to update application', message: updateError.message },
        { status: 500 }
      )
    }

    return NextResponse.json({ application }, { status: 200 })
  } catch (error) {
    console.error('Unexpected error in PATCH /api/applications/[id]:', error)
    return NextResponse.json(
      { error: 'Internal server error', message: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}

// DELETE /api/applications/[id] - Delete an application
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } | Promise<{ id: string }> }
) {
  try {
    const authResult = await requireAuth()
    if (authResult.error) {
      return authResult.error
    }
    const user = authResult.user
    const supabase = await createClient()
    const resolvedParams = params instanceof Promise ? await params : params
    const applicationId = resolvedParams.id

    // Verify the application exists and belongs to the user
    const { data: existing, error: fetchError } = await supabase
      .from('applications')
      .select('id, user_id')
      .eq('id', applicationId)
      .single()

    if (fetchError || !existing) {
      return NextResponse.json(
        { error: 'Application not found' },
        { status: 404 }
      )
    }

    if (existing.user_id !== user.id) {
      return NextResponse.json(
        { error: 'Forbidden', message: 'You do not have permission to delete this application' },
        { status: 403 }
      )
    }

    // Delete the application
    const { error: deleteError } = await supabase
      .from('applications')
      .delete()
      .eq('id', applicationId)
      .eq('user_id', user.id) // Double-check user ownership

    if (deleteError) {
      console.error('Error deleting application:', deleteError)
      return NextResponse.json(
        { error: 'Failed to delete application', message: deleteError.message },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { message: 'Application deleted successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Unexpected error in DELETE /api/applications/[id]:', error)
    return NextResponse.json(
      { error: 'Internal server error', message: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}


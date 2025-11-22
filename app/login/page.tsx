"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleGoogleSignIn = async () => {
    setLoading(true)
    try {
      const supabase = createClient()
      const { error } = await supabase.auth.signInWithOAuth({ 
        provider: 'google', 
        options: { 
          redirectTo: `${window.location.origin}/dashboard` 
        } 
      })
      
      if (error) {
        console.error('Sign in failed', error)
        alert(`Sign in failed: ${error.message}`)
        setLoading(false)
      }
      // If successful, Supabase will redirect automatically
    } catch (err) {
      console.error('Sign in error', err)
      alert('Sign in failed. Please try again.')
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-background">
      <Card className="w-full max-w-md p-8">
        <h1 className="text-2xl font-bold mb-2">Welcome to AutoTrackr</h1>
        <p className="text-sm text-muted-foreground mb-6">Sign in to view your dashboard and captured applications.</p>

        <div className="space-y-3">
          <Button onClick={handleGoogleSignIn} className="w-full" disabled={loading}>
            {loading ? 'Redirecting...' : 'Continue with Google'}
          </Button>
        </div>
      </Card>
    </main>
  )
}

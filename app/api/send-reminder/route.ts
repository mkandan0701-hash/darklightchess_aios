import { NextResponse } from 'next/server'
import { withAuth } from '@/lib/auth/withAuth'

// Fee reminders (email + WhatsApp) are turned off (2026-12-08). The route is kept so an old
// browser tab gets a clear message instead of a 404. Restore from git history to re-enable.
export const POST = withAuth(async () => {
  return NextResponse.json(
    { success: false, error: 'Fee reminders are turned off' },
    { status: 403 }
  )
})

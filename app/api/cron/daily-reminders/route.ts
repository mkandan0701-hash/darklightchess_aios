import { NextRequest, NextResponse } from 'next/server'
import { Database } from '@/lib/supabaseClient'

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
  }

  const startTime = Date.now()
  const timestamp = new Date().toISOString()

  console.log(`[CRON START] Running at ${timestamp}`)

  // No user session — a cron trigger authenticates via CRON_SECRET above, not a branch scope.
  const db = Database.system()

  let payments
  try {
    payments = await db.getPayments()
  } catch (err) {
    console.error('[CRON ERROR] database query failed:', err)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch payments' },
      { status: 500 }
    )
  }

  const today = new Date()
  const currentYM = today.getUTCFullYear() * 12 + today.getUTCMonth()
  const dayOfMonth = today.getUTCDate()

  let newlyMarkedOverdue = 0

  if (dayOfMonth >= 8) {
    const toMarkOverdue = payments.filter((payment) => {
      if (payment.status !== 'pending' || !payment.dueDate) return false

      const due = new Date(payment.dueDate)
      if (isNaN(due.getTime())) {
        console.warn(`[CRON WARN] Unparseable dueDate for payment ${payment.id}: "${payment.dueDate}"`)
        return false
      }
      return due.getUTCFullYear() * 12 + due.getUTCMonth() <= currentYM
    })

    // One batched write (10 rows per request) rather than one request per payment.
    if (toMarkOverdue.length > 0) {
      try {
        await db.markPaymentsOverdue(toMarkOverdue.map((p) => p.id))
        for (const payment of toMarkOverdue) payment.status = 'overdue'
        newlyMarkedOverdue = toMarkOverdue.length
      } catch (err) {
        console.error('[CRON ERROR] Failed to mark payments overdue:', err)
      }
    }
  }

  // Fee reminders are turned off (2026-12-08). This cron now only flips pending dues to
  // overdue after the 8th; it sends no email or WhatsApp.
  const duration = Date.now() - startTime

  console.log(
    `[CRON COMPLETED] { newlyMarkedOverdue: ${newlyMarkedOverdue}, duration: ${duration}ms }`
  )

  return NextResponse.json({
    success: true,
    newlyMarkedOverdue,
    timestamp,
  })
}

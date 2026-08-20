import { PageHeader } from '@/components/page-header'
import { QuickActions } from '@/components/dashboard/quick-actions'
import {
  DashboardStats,
  PendingPayments,
  RecentActivity,
  RecentCases,
  TodaySchedule,
  UpcomingDeadlines,
} from '@/components/dashboard/widgets'
import { currentUser } from '@/lib/data'

export default function DashboardPage() {
  const firstName = currentUser.name.split(' ')[0]
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title={`Good morning, ${firstName}`}
        description="Here's what requires your attention today."
      />

      <div className="space-y-6">
        <QuickActions />

        <DashboardStats />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <TodaySchedule />
          </div>
          <UpcomingDeadlines />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <RecentCases />
            <PendingPayments />
          </div>
          <RecentActivity />
        </div>
      </div>
    </div>
  )
}

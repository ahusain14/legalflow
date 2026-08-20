import { Plus } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { CasesView } from '@/components/cases/cases-view'

export default function CasesPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Cases"
        description="Manage and track all matters across your practice."
      >
        <Button size="sm">
          <Plus />
          New Case
        </Button>
      </PageHeader>
      <CasesView />
    </div>
  )
}

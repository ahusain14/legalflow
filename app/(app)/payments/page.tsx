import { PageHeader } from '@/components/page-header'
import { PaymentsView } from '@/components/workspace-views'

export default function PaymentsPage() {
  return <><PageHeader title="Payments" description="Track invoices, collections, and outstanding fees." /><PaymentsView /></>
}

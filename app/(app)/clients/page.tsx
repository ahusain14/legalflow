import { PageHeader } from '@/components/page-header'
import { ClientsView } from '@/components/clients/clients-view'

export default function ClientsPage() {
  return <><PageHeader title="Clients" description="Manage client relationships and matter history." /><ClientsView /></>
}

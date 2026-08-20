import { notFound } from 'next/navigation'
import { cases, getCase } from '@/lib/data'
import { CaseDetailView } from '@/components/case/case-detail-view'

export function generateStaticParams() {
  return cases.map((c) => ({ id: c.id }))
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const caseData = getCase(id)
  if (!caseData) notFound()
  return <CaseDetailView caseData={caseData} />
}

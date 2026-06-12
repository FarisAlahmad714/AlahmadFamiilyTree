import { readFamilyData } from '@/lib/family-data'
import FamilyTreeClient from '@/components/FamilyTreeClient'
import type { Session } from '@/lib/auth'

const readOnlySession: Session | null = null

export default async function TreePage() {
  const familyData = readFamilyData()
  return <FamilyTreeClient initialData={familyData} session={readOnlySession} />
}

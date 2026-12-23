import type { Metadata } from 'next'
import { UnitPage } from '@/components/UnitPage'
import { PAY_MEX } from '@/content/site'

export const metadata: Metadata = { title: PAY_MEX.name, description: PAY_MEX.summary }

export default function PayMex() {
  return <UnitPage unit={PAY_MEX} />
}

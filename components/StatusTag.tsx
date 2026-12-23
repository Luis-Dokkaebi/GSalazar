import { STATUSES, type Status } from '@/content/site'

export function StatusTag({ status }: { readonly status: Status }) {
  return (
    <span className="status" data-status={status}>
      {STATUSES[status].label}
    </span>
  )
}

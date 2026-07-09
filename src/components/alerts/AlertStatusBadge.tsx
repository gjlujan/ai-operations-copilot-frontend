type AlertStatusBadgeProps = {
  status: string;
};

export function AlertStatusBadge({ status }: AlertStatusBadgeProps) {
  return <span className={`badge badge-status badge-${status}`}>{status}</span>;
}

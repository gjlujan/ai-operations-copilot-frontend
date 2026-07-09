type ResourceStatusBadgeProps = {
  status: string;
};

export function ResourceStatusBadge({ status }: ResourceStatusBadgeProps) {
  return <span className={`badge badge-resource badge-${status}`}>{status}</span>;
}

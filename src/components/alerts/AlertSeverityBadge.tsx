type AlertSeverityBadgeProps = {
  severity: string;
};

export function AlertSeverityBadge({ severity }: AlertSeverityBadgeProps) {
  return (
    <span className={`badge badge-severity badge-${severity}`}>
      {severity}
    </span>
  );
}

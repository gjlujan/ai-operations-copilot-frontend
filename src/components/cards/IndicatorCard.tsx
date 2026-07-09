type IndicatorCardProps = {
  label: string;
  value: string | number;
  tone?: "default" | "alert" | "critical" | "success";
  helper?: string;
};

export function IndicatorCard({
  label,
  value,
  tone = "default",
  helper,
}: IndicatorCardProps) {
  return (
    <article className={`card indicator-card tone-${tone}`}>
      <p className="card-label">{label}</p>
      <p className="card-value">{value}</p>
      {helper ? <p className="card-helper">{helper}</p> : null}
    </article>
  );
}

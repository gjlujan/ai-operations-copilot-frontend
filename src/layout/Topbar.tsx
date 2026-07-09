type TopbarProps = {
  title: string;
  description: string;
};

export function Topbar({ title, description }: TopbarProps) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Centro de control</p>
        <h2>{title}</h2>
        <p className="topbar-description">{description}</p>
      </div>
    </header>
  );
}

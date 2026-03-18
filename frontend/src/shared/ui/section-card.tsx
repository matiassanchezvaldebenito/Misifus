type SectionCardProps = {
  title: string;
  body: string;
};

export function SectionCard({ title, body }: SectionCardProps) {
  return (
    <article className="section-card">
      <span className="panel-label">Foundation</span>
      <h2>{title}</h2>
      <p>{body}</p>
    </article>
  );
}

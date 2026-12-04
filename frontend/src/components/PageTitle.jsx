export default function PageTitle({ eyebrow, title, description }) {
  return <div className="page-title">
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h1>{title}</h1>
    {description && <p>{description}</p>}
  </div>;
}

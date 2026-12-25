export default function SectionHead({ tag, tagClass = '', title }) {
  return (
    <div className="section-head">
      <span className={`section-tag ${tagClass}`.trim()}>{tag}</span>
      <h2 className="section-title">{title}</h2>
    </div>
  )
}

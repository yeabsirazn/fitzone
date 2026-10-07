// Reusable heading for each section.
// Props: subtitle (small text above), title (main heading), text (optional paragraph)
function SectionTitle({ subtitle, title, text }) {
  return (
    <div className="section-title">
      {subtitle && <p className="eyebrow">{subtitle}</p>}
      <h2>{title}</h2>
      {/* Conditional rendering: only show the paragraph if "text" was passed */}
      {text && <p className="section-text">{text}</p>}
    </div>
  )
}

export default SectionTitle

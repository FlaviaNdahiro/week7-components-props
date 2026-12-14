/**
 * Reusable container for grouping related content.
 *
 * @param {{
 *   title: string,
 *   children: React.ReactNode,
 *   className?: string
 * }} props
 */
function Panel({ title, children, className = "" }) {
  return (
    <section className={`panel ${className}`}>
      <h2 className="panel-title">{title}</h2>
      <div className="panel-content">{children}</div>
    </section>
  );
}

export default Panel;

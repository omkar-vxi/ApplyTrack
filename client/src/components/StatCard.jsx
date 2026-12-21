export default function StatCard({ label, value, detail, icon: Icon, tone }) {
  return (
    <article className="stat-card">
      <div className="stat-copy">
        <span className="stat-label">{label}</span>
        <strong className="stat-value">{value}</strong>
        <span className="stat-detail">{detail}</span>
      </div>
      <span className={`stat-icon ${tone}`}><Icon size={20} strokeWidth={1.8} /></span>
    </article>
  );
}

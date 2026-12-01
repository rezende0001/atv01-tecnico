export default function StatCard({ label, value, color, hint }) {
  return (
    <div className="card stat-card">
      <span className="stat-label">{label}</span>
      <strong className="stat-value" style={color ? { color } : undefined}>{value}</strong>
      {hint && <span className="stat-hint">{hint}</span>}
    </div>
  );
}

export default function StatCard({ title, value, icon: Icon, color, note }) {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ backgroundColor: color }}>
        <Icon size={25} color="#ffffff" />
      </div>

      <div className="stat-info">
        <p>{title}</p>
        <h2>{value}</h2>
        <small>{note}</small>
      </div>
    </div>
  );
}
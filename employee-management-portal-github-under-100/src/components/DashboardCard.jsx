function DashboardCard({ title, value, description }) {
  return (
    <article className="dashboard-card">
      <p className="card-label">{title}</p>
      <p className="card-value">{value}</p>
      <p className="card-description">{description}</p>
    </article>
  );
}
export default DashboardCard;
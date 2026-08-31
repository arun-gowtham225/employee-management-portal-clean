import DashboardCard from "../components/DashboardCard";

function Dashboard({ employees }) {
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter((e) => e.status === "Active").length;
  const inactiveEmployees = employees.filter((e) => e.status === "Inactive").length;
  const departments = new Set(employees.map((e) => e.department)).size;

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Overview</p>
          <h2>Dashboard</h2>
          <p>Welcome to the Employee Management Portal.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <DashboardCard title="Total Employees" value={totalEmployees} description="All employees" />
        <DashboardCard title="Active Employees" value={activeEmployees} description="Currently active" />
        <DashboardCard title="Inactive Employees" value={inactiveEmployees} description="Currently inactive" />
        <DashboardCard title="Departments" value={departments} description="Unique departments" />
      </div>
    </section>
  );
}
export default Dashboard;
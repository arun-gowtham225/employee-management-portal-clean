function EmployeeDetails({ employee, onBack }) {
  if (!employee) {
    return (
      <div className="empty-state">
        <h3>No employee selected.</h3>
        <button className="primary-btn" onClick={onBack}>Back to Employees</button>
      </div>
    );
  }

  const isActive = employee.status === "Active";

  return (
    <section>
      <button className="back-btn" onClick={onBack}>← Back to Employees</button>

      <div className="details-card">
        <div className="details-header">
          <div className="large-avatar">{employee.name.charAt(0)}</div>
          <div>
            <p className="eyebrow">Employee Details</p>
            <h2>{employee.name}</h2>
            <p>{employee.designation}</p>
          </div>
          <span className={isActive ? "status active" : "status inactive"}>
            {employee.status}
          </span>
        </div>

        <div className="details-grid">
          <div><span>Employee ID</span><strong>{employee.employeeId}</strong></div>
          <div><span>Name</span><strong>{employee.name}</strong></div>
          <div><span>Email</span><strong>{employee.email}</strong></div>
          <div><span>Phone</span><strong>{employee.phone}</strong></div>
          <div><span>Department</span><strong>{employee.department}</strong></div>
          <div><span>Designation</span><strong>{employee.designation}</strong></div>
          <div><span>Status</span><strong>{employee.status}</strong></div>
        </div>
      </div>
    </section>
  );
}
export default EmployeeDetails;
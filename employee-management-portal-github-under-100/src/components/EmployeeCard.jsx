function EmployeeCard({ employee, onDelete, onView }) {
  const isActive = employee.status === "Active";

  return (
    <article className="employee-card">
      <div className="employee-top">
        <div className="avatar">{employee.name.charAt(0)}</div>
        <div>
          <h3>{employee.name}</h3>
          <p className="muted">{employee.employeeId}</p>
        </div>
        <span className={isActive ? "status active" : "status inactive"}>
          {employee.status}
        </span>
      </div>

      <div className="employee-info">
        <p><strong>Department:</strong> {employee.department}</p>
        <p><strong>Designation:</strong> {employee.designation}</p>
        <p><strong>Email:</strong> {employee.email}</p>
        <p><strong>Phone:</strong> {employee.phone}</p>
      </div>

      <div className="actions">
        <button className="primary-btn" onClick={() => onView(employee)}>
          View Details
        </button>
        <button className="danger-btn" onClick={() => onDelete(employee.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}
export default EmployeeCard;
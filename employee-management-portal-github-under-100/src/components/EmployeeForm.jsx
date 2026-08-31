import { useState } from "react";

const initialData = {
  employeeId: "",
  name: "",
  email: "",
  phone: "",
  department: "",
  designation: "",
  status: "Active",
};

function EmployeeForm({ onAdd }) {
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const next = {};

    if (!formData.employeeId.trim()) next.employeeId = "Employee ID is required.";
    if (!formData.name.trim()) next.name = "Full Name is required.";

    if (!formData.email.trim()) {
      next.email = "Email is required.";
    } else if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(formData.email)) {
      next.email = "Enter a valid email.";
    }

    if (!/^\\d{10}$/.test(formData.phone)) {
      next.phone = "Phone number must contain exactly 10 digits.";
    }

    if (!formData.department.trim()) next.department = "Department is required.";
    if (!formData.designation.trim()) next.designation = "Designation is required.";

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onAdd({
      ...formData,
      id: Date.now(),
    });

    setFormData(initialData);
    setErrors({});
  };

  const handleReset = () => {
    setFormData(initialData);
    setErrors({});
  };

  const field = (name, label, type = "text") => (
    <label className="form-field">
      <span>{label}</span>
      <input
        name={name}
        type={type}
        value={formData[name]}
        onChange={handleChange}
      />
      {errors[name] && <small className="form-error">{errors[name]}</small>}
    </label>
  );

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <div className="section-heading">
        <div>
          <p className="eyebrow">Employee Management</p>
          <h2>Add Employee</h2>
        </div>
        <p>Enter the employee information below.</p>
      </div>

      <div className="form-grid">
        {field("employeeId", "Employee ID")}
        {field("name", "Full Name")}
        {field("email", "Email", "email")}
        {field("phone", "Phone Number", "tel")}
        {field("department", "Department")}
        {field("designation", "Designation")}

        <label className="form-field">
          <span>Status</span>
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </label>
      </div>

      <div className="form-actions">
        <button className="primary-btn" type="submit">Add Employee</button>
        <button className="secondary-btn" type="button" onClick={handleReset}>Reset</button>
      </div>
    </form>
  );
}

export default EmployeeForm;
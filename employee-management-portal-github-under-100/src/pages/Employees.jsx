import { useState } from "react";
import EmployeeCard from "../components/EmployeeCard";
import SearchBar from "../components/SearchBar";

function Employees({ employees, onDelete, onView }) {
  const [searchText, setSearchText] = useState("");
  const [department, setDepartment] = useState("");

  const departments = [...new Set(employees.map((e) => e.department))].sort();

  const filteredEmployees = employees.filter((employee) => {
    const matchesName = employee.name.toLowerCase().includes(searchText.toLowerCase());
    const matchesDepartment = !department || employee.department === department;
    return matchesName && matchesDepartment;
  });

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Team Directory</p>
          <h2>Employees</h2>
          <p>Search, filter, view, and delete employees.</p>
        </div>
        <div className="count-pill">{employees.length} Employees</div>
      </div>

      <SearchBar
        searchText={searchText}
        setSearchText={setSearchText}
        department={department}
        setDepartment={setDepartment}
        departments={departments}
      />

      {filteredEmployees.length === 0 ? (
        <div className="empty-state">
          <h3>No Employees Found</h3>
          <p>Try changing your search or department filter.</p>
        </div>
      ) : (
        <div className="employee-grid">
          {filteredEmployees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              onDelete={onDelete}
              onView={onView}
            />
          ))}
        </div>
      )}
    </section>
  );
}
export default Employees;
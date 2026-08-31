import { useEffect, useState } from "react";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import AddEmployee from "./pages/AddEmployee";
import EmployeeDetails from "./pages/EmployeeDetails";
import About from "./pages/About";
import { fetchEmployees } from "./services/api";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  useEffect(() => {
    const loadEmployees = async () => {
      try {
        const data = await fetchEmployees();

        const formattedEmployees = data.map((employee) => ({
          id: employee.id,
          employeeId: `EMP${String(employee.id).padStart(3, "0")}`,
          name: employee.name,
          email: employee.email,
          phone: employee.phone,
          department: employee.company?.name || "General",
          designation: employee.company?.catchPhrase || "Employee",
          status: employee.id % 2 === 0 ? "Inactive" : "Active",
        }));

        setEmployees(formattedEmployees);
      } catch {
        setError("Unable to load employee data. Please check your connection and try again.");
      } finally {
        setLoading(false);
      }
    };

    loadEmployees();
  }, []);

  const addEmployee = (employee) => {
    setEmployees((prev) => [...prev, employee]);
    setCurrentPage("employees");
  };

  const deleteEmployee = (id) => {
    setEmployees((prev) => prev.filter((employee) => employee.id !== id));
    if (selectedEmployee?.id === id) {
      setSelectedEmployee(null);
      setCurrentPage("employees");
    }
  };

  const viewEmployee = (employee) => {
    setSelectedEmployee(employee);
    setCurrentPage("details");
  };

  const renderPage = () => {
    if (loading) {
      return <div className="message"><div className="loader" />Loading...</div>;
    }

    if (error) {
      return (
        <div className="message error-message">
          <h2>Something went wrong</h2>
          <p>{error}</p>
        </div>
      );
    }

    switch (currentPage) {
      case "dashboard":
        return <Dashboard employees={employees} />;
      case "employees":
        return <Employees employees={employees} onDelete={deleteEmployee} onView={viewEmployee} />;
      case "add":
        return <AddEmployee onAdd={addEmployee} />;
      case "details":
        return <EmployeeDetails employee={selectedEmployee} onBack={() => setCurrentPage("employees")} />;
      case "about":
        return <About />;
      default:
        return <Dashboard employees={employees} />;
    }
  };

  return (
    <div className="app-shell">
      <Header />
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="container">{renderPage()}</main>
      <Footer />
    </div>
  );
}

export default App;
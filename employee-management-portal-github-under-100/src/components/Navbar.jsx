function Navbar({ currentPage, setCurrentPage }) {
  const links = [
    ["dashboard", "Dashboard"],
    ["employees", "Employees"],
    ["add", "Add Employee"],
    ["about", "About"],
  ];

  return (
    <nav className="navbar">
      <div className="nav-inner">
        {links.map(([id, label]) => (
          <button
            key={id}
            className={currentPage === id ? "nav-link active-link" : "nav-link"}
            onClick={() => setCurrentPage(id)}
          >
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}
export default Navbar;
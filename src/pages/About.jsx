function About() {
  return (
    <section className="about-card">
      <p className="eyebrow">Information</p>
      <h2>About the Application</h2>
      <p>
        Employee Management Portal is a React application for managing
        employee information through a simple dashboard and directory.
      </p>

      <div className="about-grid">
        <div>
          <h3>Company Name</h3>
          <p>Employee Management Solutions</p>
        </div>
        <div>
          <h3>React Version Used</h3>
          <p>React 18+</p>
        </div>
        <div>
          <h3>Team Members</h3>
          <ul>
            <li>Team Member 1</li>
            <li>Team Member 2</li>
            <li>Team Member 3</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
export default About;
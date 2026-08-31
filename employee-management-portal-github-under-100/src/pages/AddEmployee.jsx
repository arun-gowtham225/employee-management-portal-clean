import EmployeeForm from "../components/EmployeeForm";

function AddEmployee({ onAdd }) {
  return (
    <section>
      <EmployeeForm onAdd={onAdd} />
    </section>
  );
}
export default AddEmployee;
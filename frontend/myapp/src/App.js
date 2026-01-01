import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css"; // Ensure this import is here

function App() {
  const [editingStudent, setEditingStudent] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const refresh = () => setRefreshTrigger((prev) => prev + 1);

  return (
    <div className="container">
      {/* App Header */}
      <header className="list-title" style={{ borderLeft: 'none', textAlign: 'center', marginBottom: '30px' }}>
        <h1>Student Management System</h1>
      </header>

      {/* Main Content */}
      <div className="main-content">
        {/* Form Section */}
        <section className="form-section">
          <StudentForm
            refresh={refresh}
            editingStudent={editingStudent}
            setEditingStudent={setEditingStudent}
          />
        </section>

        {/* List Section */}
        <section className="list-section">
          <StudentList
            onEdit={setEditingStudent}
            refreshTrigger={refreshTrigger}
          />
        </section>
      </div>
    </div>
  );
}

export default App;
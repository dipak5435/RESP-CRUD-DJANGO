import { useState, useEffect } from "react";
import API from "../services/api";

function StudentForm({ refresh, editingStudent, setEditingStudent }) {
  const [student, setStudent] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    city: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  // 🔹 Fill form when editing
  useEffect(() => {
    if (editingStudent) {
      setStudent(editingStudent);
    } else {
      setStudent({
        first_name: "",
        last_name: "",
        phone: "",
        city: "",
      });
      setErrors({});
    }
  }, [editingStudent]);

  // 🔹 Frontend validation
  const validate = () => {
    const newErrors = {};

    if (!student.first_name || student.first_name.trim().length < 2) {
      newErrors.first_name = "First name must be at least 2 characters";
    }

    if (!student.last_name) {
      newErrors.last_name = "Last name is required";
    }

    if (!/^\d{10}$/.test(student.phone)) {
      newErrors.phone = "Phone number must be exactly 10 digits";
    }

    if (!student.city) {
      newErrors.city = "City is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 🔹 Submit handler (CREATE + UPDATE)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    if (!validate()) return;

    try {
      if (editingStudent) {
        // ✅ UPDATE
        await API.put(
          `students/${editingStudent.id}/update/`,
          student
        );
        setEditingStudent(null);
      } else {
        // ✅ CREATE
        await API.post("students/create/", student);
      }

      refresh();
      setStudent({
        first_name: "",
        last_name: "",
        phone: "",
        city: "",
      });
      setErrors({});
    } catch (error) {
      if (error.response?.data) {
        setServerError("Validation failed. Please check inputs.");
      } else {
        setServerError("Server error. Try again later.");
      }
    }
  };

  return (
    <div className="container">
      <form className="form-container" onSubmit={handleSubmit}>
        <h3 className="form-title">
          {editingStudent ? "Edit Student" : "Register Student"}
        </h3>

        <div className="form-group">
          <label>First Name</label>
          <input
            placeholder="Enter first name"
            value={student.first_name}
            onChange={(e) =>
              setStudent({ ...student, first_name: e.target.value })
            }
          />
          {errors.first_name && (
            <small className="error">{errors.first_name}</small>
          )}
        </div>

        <div className="form-group">
          <label>Last Name</label>
          <input
            placeholder="Enter last name"
            value={student.last_name}
            onChange={(e) =>
              setStudent({ ...student, last_name: e.target.value })
            }
          />
          {errors.last_name && (
            <small className="error">{errors.last_name}</small>
          )}
        </div>

        <div className="form-group">
          <label>Mobile</label>
          <input
            placeholder="10 digits (e.g. 9876543210)"
            value={student.phone}
            onChange={(e) =>
              setStudent({ ...student, phone: e.target.value })
            }
          />
          {errors.phone && (
            <small className="error">{errors.phone}</small>
          )}
        </div>

        <div className="form-group">
          <label>City</label>
          <input
            placeholder="Enter city"
            value={student.city}
            onChange={(e) =>
              setStudent({ ...student, city: e.target.value })
            }
          />
          {errors.city && (
            <small className="error">{errors.city}</small>
          )}
        </div>

        {serverError && (
          <p className="error" style={{ textAlign: "center" }}>
            {serverError}
          </p>
        )}

        <button type="submit" className="btn-submit">
          {editingStudent ? "Update Student" : "Register Student"}
        </button>

        {editingStudent && (
          <button
            type="button"
            className="btn-cancel"
            onClick={() => setEditingStudent(null)}
          >
            Cancel Edit
          </button>
        )}
      </form>
    </div>
  );
}

export default StudentForm;

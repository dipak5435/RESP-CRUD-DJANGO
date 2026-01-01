import { useEffect, useState } from "react";
import API from "../services/api";

function StudentList({ refreshTrigger, onEdit }) {
  const [students, setStudents] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const recordsPerPage = 5;

  // 🔹 Fetch students (server-side pagination)
  const fetchStudents = async (page = 1) => {
    try {
      const res = await API.get(`students/?page=${page}`);
      setStudents(res.data.results);
      setTotalPages(Math.ceil(res.data.count / recordsPerPage));
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  useEffect(() => {
    fetchStudents(currentPage);
  }, [currentPage, refreshTrigger]);

  // 🔹 Delete student
  const deleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;

    try {
      await API.delete(`students/${id}/delete/`);
      fetchStudents(currentPage);
    } catch (error) {
      console.error("Error deleting student:", error);
    }
  };

  return (
    <div className="list-section">
      <h3 className="list-title">Registered Students</h3>

      {students.length === 0 ? (
        <p className="empty-msg">No records found.</p>
      ) : (
        <>
          {students.map((s) => (
            <div className="student-card" key={s.id}>
              <div className="student-info">
                <span className="student-name">
                  {s.first_name} {s.last_name}
                </span>
                <span className="student-details">
                  {s.phone} • {s.city}
                </span>
              </div>

              <div className="action-btns">
                <button
                  className="edit-btn"
                  onClick={() => {
                    onEdit(s);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteStudent(s.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {/* 🔹 Pagination */}
          <div className="pagination">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="page-btn"
            >
              Previous
            </button>

            <span className="page-info">
              Page <strong>{currentPage}</strong> of {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="page-btn"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default StudentList;

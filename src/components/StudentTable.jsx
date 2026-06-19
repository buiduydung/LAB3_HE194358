function StudentTable({ students, onEdit, onDelete }) {
  if (students.length === 0) {
    return <p className="empty-message">No students found.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="student-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Major</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.major}</td>
              <td>
                <div className="action-group">
                  <button onClick={() => onEdit(student)}>Edit</button>

                  <button
                    className="delete-btn"
                    onClick={() => onDelete(student.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;

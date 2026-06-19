import { useCallback, useEffect, useMemo, useReducer, useState } from "react";
import useTheme from "../hooks/useTheme";
import {
  ACTIONS,
  INITIAL_STUDENTS,
  MAJOR_OPTIONS,
  studentReducer,
} from "../reducers/studentReducer";
import StudentForm from "./StudentForm";
import SearchFilter from "./SearchFilter";
import StudentTable from "./StudentTable";

const STORAGE_KEY = "student-management-data";

function getInitialStudents() {
  const savedStudents = localStorage.getItem(STORAGE_KEY);

  if (!savedStudents) {
    return INITIAL_STUDENTS;
  }

  try {
    const parsedStudents = JSON.parse(savedStudents);

    if (Array.isArray(parsedStudents)) {
      return parsedStudents;
    }

    return INITIAL_STUDENTS;
  } catch {
    return INITIAL_STUDENTS;
  }
}

function StudentManagement() {
  const { theme, toggleTheme } = useTheme();

  const [students, dispatch] = useReducer(
    studentReducer,
    undefined,
    getInitialStudents,
  );

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    major: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [majorFilter, setMajorFilter] = useState("All Majors");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const resetForm = useCallback(() => {
    setFormData({
      name: "",
      age: "",
      major: "",
    });

    setEditingId(null);
  }, []);

  const handleInputChange = useCallback((event) => {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }, []);

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();

      const name = formData.name.trim();
      const age = Number(formData.age);
      const major = formData.major;

      if (!name) {
        alert("Please enter student name.");
        return;
      }

      if (!age || age <= 0) {
        alert("Please enter a valid age.");
        return;
      }

      if (!major) {
        alert("Please select student major.");
        return;
      }

      if (editingId) {
        dispatch({
          type: ACTIONS.UPDATE_STUDENT,
          payload: {
            id: editingId,
            name,
            age,
            major,
          },
        });
      } else {
        dispatch({
          type: ACTIONS.ADD_STUDENT,
          payload: {
            id: Date.now(),
            name,
            age,
            major,
          },
        });
      }

      resetForm();
    },
    [formData, editingId, resetForm],
  );

  const handleEditStudent = useCallback((student) => {
    setEditingId(student.id);

    setFormData({
      name: student.name,
      age: String(student.age),
      major: student.major,
    });
  }, []);

  const handleDeleteStudent = useCallback(
    (studentId) => {
      const confirmed = window.confirm(
        "Are you sure you want to delete this student?",
      );

      if (!confirmed) {
        return;
      }

      dispatch({
        type: ACTIONS.DELETE_STUDENT,
        payload: studentId,
      });

      if (editingId === studentId) {
        resetForm();
      }
    },
    [editingId, resetForm],
  );

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesName = student.name
        .toLowerCase()
        .includes(searchKeyword.toLowerCase().trim());

      const matchesMajor =
        majorFilter === "All Majors" || student.major === majorFilter;

      return matchesName && matchesMajor;
    });
  }, [students, searchKeyword, majorFilter]);

  return (
    <main className="app-container">
      <section className="student-card">
        <div className="header">
          <div>
            <h1>Student Management</h1>
            <p>Manage students using React Hooks</p>
          </div>

          <button className="theme-btn" onClick={toggleTheme}>
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>
        </div>

        <StudentForm
          formData={formData}
          majors={MAJOR_OPTIONS}
          isEditing={Boolean(editingId)}
          onChange={handleInputChange}
          onSubmit={handleSubmit}
          onCancel={resetForm}
        />

        <SearchFilter
          searchKeyword={searchKeyword}
          majorFilter={majorFilter}
          majors={MAJOR_OPTIONS}
          onSearchChange={setSearchKeyword}
          onMajorFilterChange={setMajorFilter}
        />

        <StudentTable
          students={filteredStudents}
          onEdit={handleEditStudent}
          onDelete={handleDeleteStudent}
        />

        <h3 className="total-students">
          Total Students: {filteredStudents.length}
        </h3>
      </section>
    </main>
  );
}

export default StudentManagement;

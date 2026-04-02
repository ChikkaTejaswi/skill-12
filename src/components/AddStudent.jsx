import React, { useState, useEffect } from "react";
import axios from "axios";

function AddStudent({ fetchStudents, editingStudent, setEditingStudent }) {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  // Prefill form when editing
  useEffect(() => {
    if (editingStudent) {
      setStudent(editingStudent);
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingStudent) {
      // UPDATE
      axios.put(`http://localhost:8080/students/${editingStudent.id}`, student)
        .then(() => {
          setEditingStudent(null);
          fetchStudents();
        });
    } else {
      // CREATE
      axios.post("http://localhost:8080/students", student)
        .then(() => fetchStudents());
    }

    // Clear form
    setStudent({ name: "", email: "", course: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={student.name} onChange={handleChange} placeholder="Name" required />
      <input name="email" value={student.email} onChange={handleChange} placeholder="Email" required />
      <input name="course" value={student.course} onChange={handleChange} placeholder="Course" required />

      <button type="submit">
        {editingStudent ? "Update Student" : "Add Student"}
      </button>
    </form>
  );
}

export default AddStudent;
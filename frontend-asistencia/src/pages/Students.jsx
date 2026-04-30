import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Students.css";

function Students() {
  const navigate = useNavigate(); 

  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(data);
  }, []);

  const saveStudents = (data) => {
    localStorage.setItem("students", JSON.stringify(data));
    setStudents(data);
  };

  const handleSubmit = () => {
    if (!name.trim()) return;

    if (editingId) {
      const updated = students.map((s) =>
        s.id === editingId ? { ...s, name } : s
      );
      saveStudents(updated);
      setEditingId(null);
    } else {
      const newStudent = {
        id: Date.now(),
        name
      };
      saveStudents([...students, newStudent]);
    }

    setName("");
  };

  const handleEdit = (student) => {
    setName(student.name);
    setEditingId(student.id);
  };

  const handleDelete = (id) => {
    const updated = students.filter((s) => s.id !== id);
    saveStudents(updated);
  };

  return (
    <div className="students fade-in">
    <div className="students">
      

      <div className="header">
        <h1>Gestión de Estudiantes</h1>
        <button onClick={() => navigate("/dashboard")}>Volver</button>
      </div>

      <div className="form">
        <input
          type="text"
          placeholder="Nombre del estudiante"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={handleSubmit}>
          {editingId ? "Actualizar" : "Agregar"}
        </button>
      </div>

      {students.length === 0 && <p>No hay estudiantes aún</p>}

      <div className="list">
        {students.map((s) => (
          <div key={s.id} className="card">
            <span>{s.name}</span>

            <div className="actions">
              <button onClick={() => handleEdit(s)}>Editar</button>
              <button onClick={() => handleDelete(s.id)}>Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}

export default Students;
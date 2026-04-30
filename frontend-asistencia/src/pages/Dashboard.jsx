import { useNavigate } from "react-router-dom";
import { logout, getUser } from "../services/authService";
import { useEffect, useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const user = getUser();

  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const s = JSON.parse(localStorage.getItem("students")) || [];
    const a = JSON.parse(localStorage.getItem("attendance")) || [];

    setStudents(s);
    setAttendance(a);
  }, []);

  const today = new Date().toISOString().split("T")[0];

  const todayAttendance = attendance.filter((a) => a.date === today);

  const presentToday = todayAttendance.filter(
    (a) => a.status === "present"
  ).length;
  

  const handleLogout = () => {
    if (window.confirm("¿Seguro que quieres cerrar sesión?")) {
      logout();

      // pequeña pausa para que se sienta más suave
      setTimeout(() => {
      navigate("/");
      }, 200);
    }
  };

  return (
  <div className="dashboard fade-in">
    <div className="card">
      <h1>Bienvenido, {user?.username}</h1>

      <div className="stats">
        <div className="stat">
          <h2>{students.length}</h2>
          <p>Estudiantes</p>
        </div>

        <div className="stat">
          <h2>{presentToday}</h2>
          <p>Presentes hoy</p>
        </div>
      </div>

      <div className="actions">
        <button onClick={() => navigate("/students")}>
          Estudiantes
        </button>

        <button onClick={() => navigate("/attendance")}>
          Asistencia
        </button>

        <button onClick={() => setShowModal(true)} className="logout">
          Cerrar sesión
        </button>
      </div>
    </div>

    
    {showModal && (
      <div className="modal">
        <div className="modal-content">
          <p>¿Seguro que quieres cerrar sesión?</p>

          <div className="modal-actions">
            <button class="no" onClick={() => setShowModal(false)}>
              Cancelar
            </button>

            <button className="yes" onClick={() => {logout();
              navigate("/");}}>
              Sí, salir
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
);
}



export default Dashboard;
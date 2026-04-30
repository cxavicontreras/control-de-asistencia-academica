import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Attendance.css";

function Attendance() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [date, setDate] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const studentsData = JSON.parse(localStorage.getItem("students")) || [];
    const attendanceData = JSON.parse(localStorage.getItem("attendance")) || [];

    setStudents(studentsData);
    setAttendance(attendanceData);

    const today = new Date().toISOString().split("T")[0];
    setDate(today);
  }, []);

  const saveAttendance = (data) => {
    localStorage.setItem("attendance", JSON.stringify(data));
    setAttendance(data);
  };

  const handleToggle = (studentId) => {
    const existing = attendance.find(
      (a) => a.studentId === studentId && a.date === date
    );

    let updated;

    if (existing) {
      updated = attendance.map((a) =>
        a.studentId === studentId && a.date === date
          ? { ...a, status: a.status === "present" ? "absent" : "present" }
          : a
      );
    } else {
      updated = [...attendance, { studentId, date, status: "present" }];
    }

    saveAttendance(updated);
  };

  const getStatus = (studentId) => {
    const record = attendance.find(
      (a) => a.studentId === studentId && a.date === date
    );
    return record?.status || "absent";
  };

  const presentCount = students.filter(
    (s) => getStatus(s.id) === "present"
  ).length;

  return (
    <div className="attendance fade-in">
    <div className="attendance">
      <div className="header">
        <h1>Asistencia</h1>
        <button onClick={() => navigate("/dashboard")}>Volver</button>
      </div>

      <div className="controls">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <h3>
          Presentes: {presentCount} / {students.length}
        </h3>
      </div>

      <div className="list">
        {students.map((s) => {
          const status = getStatus(s.id);

          return (
            <div key={s.id} className="card">
              <span>{s.name}</span>

              <button
                className={status}
                onClick={() => handleToggle(s.id)}
              >
                {status === "present" ? "Presente" : "Ausente"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
    </div>
  );
}

export default Attendance;
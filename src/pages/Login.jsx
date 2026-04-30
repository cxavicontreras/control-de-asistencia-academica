import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { login, getUser } from "../services/authService";
import "./Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = getUser();
    if (user) {
      navigate("/dashboard");
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Llená todos los campos");
      return;
    }

    if (login(username, password)) {
      navigate("/dashboard");
    } else {
      alert("Credenciales incorrectas");
    }
  };

  return (
    <div className="login-container fade-in">
      <div className="login-container">
        <form onSubmit={handleSubmit} className="login-box">
          <h2>Login</h2>

          {/* 🔥 NUEVO: instrucciones */}
          <p className="login-info">
            Esta es una demo. Podés ingresar cualquier usuario y contraseña.
            <br />
            Los datos se guardan en tu navegador.
          </p>

          <input
            type="text"
            placeholder="Ej: admin"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Ej: 1234"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Ingresar</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
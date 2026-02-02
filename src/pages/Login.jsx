import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Auth.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!username || !password) {
      alert("Please fill all fields");
      return;
    }
    localStorage.setItem("loggedIn", "true");
    navigate("/diary");
  };

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <h1 className="auth-title">📝 Dear Thoughts</h1>
        <p className="auth-subtitle">
          A private space to write, reflect, and breathe.
        </p>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="auth-btn" onClick={handleLogin}>
          Login
        </button>

        <p className="auth-link" onClick={() => navigate("/signup")}>
          Create new account →
        </p>
      </div>
    </div>
  );
}

export default Login;

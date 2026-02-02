import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Auth.css";

function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = () => {
    if (!username || !password) {
      alert("Please fill all fields");
      return;
    }

    // Demo-only storage
    localStorage.setItem("user", JSON.stringify({ username, password }));
    alert("Account created successfully!");
    navigate("/");
  };

  return (
    <div className="auth-bg">
      <div className="auth-card slide-up">
        <h1 className="auth-title">📝 Dear Thoughts</h1>
        <p className="auth-subtitle">
          Create your private space for thoughts.
        </p>

        <input
          type="text"
          placeholder="Choose a username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="auth-btn" onClick={handleSignup}>
          Sign Up
        </button>

        <p className="auth-link" onClick={() => navigate("/")}>
          Already have an account? Login →
        </p>
      </div>
    </div>
  );
}

export default Signup;

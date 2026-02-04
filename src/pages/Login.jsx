// src/pages/Login.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithPopup } from 'firebase/auth'; 
import { auth, googleProvider } from '../firebase'; // Import from your config
import '../styles/Auth.css';

const Login = () => {
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      // This opens the Google Login Pop-up
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      console.log("Logged in as:", user.displayName);
      
      // Save the token so the app knows you are logged in
      localStorage.setItem('userToken', user.accessToken);
      
      navigate('/'); // Go to Dashboard
    } catch (error) {
      console.error("Login Failed:", error.message);
      alert("Login failed: " + error.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="brand-logo">
            <span style={{fontSize: '2rem'}}>🐵</span>
            <h1>Dear Thoughts</h1>
          </div>
          <h2>Welcome Back!</h2>
          <p>Sign in to access your memories.</p>
        </div>

        {/* --- THE GOOGLE BUTTON --- */}
        <button 
          onClick={handleGoogleLogin} 
          className="auth-btn" 
          style={{ 
            backgroundColor: 'white', 
            color: '#333',
            border: '1px solid #ccc',
            marginTop: '20px',
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            gap: '10px',
            cursor: 'pointer'
          }}
        >
          <img 
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" 
            alt="Google" 
            style={{ width: '20px', height: '20px' }} 
          />
          Sign in with Google
        </button>

        <p style={{marginTop:'20px', fontSize:'0.8rem', color: '#666'}}>
          (Password login is disabled for this demo)
        </p>
      </div>
    </div>
  );
};

export default Login;
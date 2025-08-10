import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';
import img from '/ChatGPT Image 6 авг. 2025 г., 21_53_28.png';

const Login = ({ setAuth }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  function handleLogin() {
    if (email && password) {
      setAuth(true);           
      navigate('/Chatpage');     
    } else {
      alert('Email мен құпиясөзді толтырыңыз');
    }
  }

  return (
    <div className="landing-container">
      <div className="intro-card">
        <h2 className="glow-box">Welcome to Talk2History</h2>
        <img src={img} alt="History Intro" className="intro-image" />
        <p>Скучный кітаптар емес – тірі тарих!</p>
        <button className="primary-btn" onClick={handleLogin}>Кіру</button>
      </div>

      <div className="auth-card">
        <div className="tabs">
          <span className="active">Sign In</span>
          <Link to="/signup">Sign Up</Link>
        </div>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="primary-btn" onClick={handleLogin}>Кіру</button>
        <p className="forgot">Құпиясөзді ұмыттың ба?</p>
        <div className="divider">немесе</div>
        <button className="google-btn">Google арқылы кіру</button>
      </div>
    </div>
  );
};

export default Login;

import React, { useState, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';
import './Login.css';
import { AuthContext } from '../../Context/AuthContext';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const { login } = useContext(AuthContext); // ⚡ lấy login function từ Context

  const validate = () => {
    const newErrors = {};
    if (!email.trim()) newErrors.email = 'Email is required';
    if (!password) newErrors.password = 'Password is required';
    return newErrors;
  };

const handleLogin = async (e) => {
  e.preventDefault();

  const validationErrors = validate();
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  try {
    const res = await axios.post("http://localhost:8080/api/auth/login", { email, password });
    const { token, user } = res.data;

    if (!token || !user) {
      setErrors({ form: "Invalid login response" });
      return;
    }

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    login(user, token); // ⚡ update context trước

    switch (user.roles[0]) {
      case "PET_OWNER":
        navigate("/home");
        break;
      case "VETERINARIAN":
        navigate("/vet/dashboard");
        break;
      case "SHELTER":
        navigate("/shelter/dashboard");
        break;
      case "ADMIN":
        navigate("/admin/dashboard");
        break;
      default:
        navigate("/");
    }

  } catch (err) {
    console.error("Login failed:", err);
    setErrors({ form: "Login failed. Check credentials." });
  }
};





  const handleGoogleLogin = async (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      const { email, name } = decoded;

      const res = await axios.post('http://localhost:8080/api/auth/google-login', { email, name });
      const { token, user } = res.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      login(user, token); // ⚡ update context

      switch (user.roles[0]) {
        case 'PET_OWNER': navigate('/owner/dashboard'); break;
        case 'VETERINARIAN': navigate('/vet/dashboard'); break;
        case 'SHELTER': navigate('/shelter/dashboard'); break;
        case 'ADMIN': navigate('/admin/dashboard'); break;
        default: navigate('/');
      }

    } catch (err) {
      console.error(err);
      setErrors({ form: 'Google login failed' });
    }
  };

  return (
    <div className="login-page">
      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Welcome Back</h1>
        <p>Sign in to continue</p>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="error-msg">{errors.email}</span>}
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className={errors.password ? 'input-error' : ''}
            />
            {errors.password && <span className="error-msg">{errors.password}</span>}
          </div>

          <button type="submit" className="login-btn">Sign In</button>
          {errors.form && <span className="error-msg">{errors.form}</span>}
        </form>

        <div className="divider"><span>or</span></div>

        <GoogleLogin
          onSuccess={handleGoogleLogin}
          onError={() => setErrors({ form: 'Google login failed' })}
        />

        <div className="login-footer">
          <button onClick={() => navigate('/forgot-password')} className="link-btn">Forgot Password?</button>
          <button onClick={() => navigate('/register')} className="link-btn">Create an Account</button>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;

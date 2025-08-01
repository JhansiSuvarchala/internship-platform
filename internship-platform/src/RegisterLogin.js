import React, { useState } from 'react';
import './RegisterLogin.css';

const RegisterLogin = ({ setIsLoggedIn }) => {
  const [showLogin, setShowLogin] = useState(true);
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    number: '',
    password: '',
    confirmPassword: '', // Added confirm password state
  });
  const [loginData, setLoginData] = useState({ number: '', password: '' });
  const [showPassword, setShowPassword] = useState(false); // Toggle password visibility

  const handleRegister = async (e) => {
    e.preventDefault();
  
    // Check if registration number contains "FA04" or "fa04" as a substring anywhere
    const registrationNumberPattern = /(FA04|fa04|LA04|la04)/;
    if (!registrationNumberPattern.test(registerData.number)) {
      alert("Registration number must contain the substring 'FA04' or 'fa04'.");
      return;
    }

    // Check if passwords match
    if (registerData.password !== registerData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
  
    try {
      const response = await fetch('http://localhost:5000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: registerData.name,
          email: registerData.email,
          number: registerData.number,
          password: registerData.password,
          confirmPassword: registerData.confirmPassword,
        }),
      });
  
      if (response.ok) {
        alert('Registered successfully!');
        setShowLogin(true);
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Registration failed!');
      }
    } catch (error) {
      console.error('Error registering:', error);
      alert('An error occurred during registration. Please try again.');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData),
      });

      if (response.ok) {
        localStorage.setItem('isLoggedIn', 'true');
        setIsLoggedIn(true);
        window.location.href = '/image';
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Invalid Registration number or password!');
      }
    } catch (error) {
      console.error('Error logging in:', error);
      alert('An error occurred during login. Please try again.');
    }
  };

  return (
    <div className="auth-container">
      <img
        src="https://vignan.ac.in/newvignan/assets/images/Logo%20with%20Deemed.svg"
        alt="Logo"
        className="auth-logo"
      />
      {showLogin ? (
        <form className="auth-form" onSubmit={handleLogin}>
          <h2>LOGIN</h2>
          <input
            type="string"
            placeholder="Registration Number"
            value={loginData.number}
            onChange={(e) => setLoginData({ ...loginData, number: e.target.value })}
            required
          />
          <div className="password-container">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? '🙈' : '👁'}
            </span>
          </div>
          <button type="submit">Login</button>
          <p onClick={() => setShowLogin(false)} className="toggle-text">
            Don't have an account? <strong>Create one</strong>
          </p>
        </form>
      ) : (
        <form className="auth-form" onSubmit={handleRegister}>
          <h2>Register</h2>
          <input
            type="text"
            placeholder="Name"
            value={registerData.name}
            onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={registerData.email}
            onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Registration Number"
            value={registerData.number}
            onChange={(e) => setRegisterData({ ...registerData, number: e.target.value })}
            required
          />
          <div className="password-container">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={registerData.password}
              onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? '🙈' : '👁'}
            </span>
          </div>
          <div className="password-container">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Confirm Password"
              value={registerData.confirmPassword}
              onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? '🙈' : '👁'}
            </span>
          </div>
          <button type="submit">Register</button>
          <p onClick={() => setShowLogin(true)} className="toggle-text">
            Already have an account? <strong>Login here</strong>
          </p>
        </form>
      )}
    </div>
  );
};

export default RegisterLogin;
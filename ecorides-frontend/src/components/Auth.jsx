import React, { useState } from 'react';
import { login, signup } from '../services/api';
import './Auth.css';

const Auth = ({ onLoginSuccess }) => {
  const [isLoginView, setIsLoginView] = useState(true);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

    try {
      if (isLoginView) {
        const response = await login({ userName: data.userName, password: data.password });
        localStorage.setItem('jwt_token', response.data);
        onLoginSuccess();
      } else {
        await signup(data);
        alert('Signup successful! Please log in.');
        setIsLoginView(true);
      }
    } catch (error) {
      console.error(`${isLoginView ? 'Login' : 'Signup'} failed:`, error);
      alert(`${isLoginView ? 'Login' : 'Signup'} failed. Please check your details.`);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{isLoginView ? 'Welcome Back!' : 'Create Your Account'}</h2>
        <p>{isLoginView ? 'Log in to continue your journey' : 'Join the EcoRides community'}</p>
        
        <form onSubmit={handleSubmit}>
          {!isLoginView && (
            <>
              <input type="email" name="email" placeholder="Email" required />
              <input type="text" name="phoneNumber" placeholder="Phone Number" required />
            </>
          )}
          <input type="text" name="userName" placeholder="Username" required />
          <input type="password" name="password" placeholder="Password" required />
          <button type="submit">{isLoginView ? 'Login' : 'Sign Up'}</button>
        </form>
        
        <div className="auth-toggle">
          {isLoginView ? "Don't have an account?" : 'Already have an account?'}
          <button onClick={() => setIsLoginView(!isLoginView)}>
            {isLoginView ? 'Sign Up' : 'Login'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
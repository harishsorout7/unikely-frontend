import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginForm.css';
const NewLogin = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="login-container">
        <div className="login-card">
          <div className="lock-icon">
            <i className="bi bi-lock"></i>
          </div>
          <h2 className="text-gradient">Login</h2>
          <form>
            <div className="mb-3">
              <input type="email" className="form-control custom-input" placeholder="Email" />
            </div>
            <div className="mb-3">
              <input type="password" className="form-control custom-input" placeholder="Password" />
            </div>
            <div className="mb-3 form-check">
              <input type="checkbox" className="form-check-input" id="saveCredentials" />
              <label className="form-check-label text-light" htmlFor="saveCredentials">
                Save credentials
              </label>
            </div>
            <button type="button" className="btn btn-custom w-100" onClick={() => navigate('/dashboard')}>
              Login
            </button>
            <div className="text-center mt-3">
              <a href="#reset" className="text-light">
                Forgot password? Reset
              </a>
            </div>
            <div className="text-center mt-2">
              <a href="#signup" className="text-light">
                Don't have an account? Signup
              </a>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default NewLogin;

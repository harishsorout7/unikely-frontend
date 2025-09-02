import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom'; // If using react-router

// Mock validation (replace with your schema or react-hook-form rules)
const emailValidation = {
  required: 'Email is required',
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Enter a valid email'
  }
};
const passwordValidation = {
  required: 'Password is required',
  minLength: { value: 6, message: 'Password must be at least 6 characters' }
};

export default function AuthLogin({ inputClass }) {
  const navigate = useNavigate();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [loginError, setLoginError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      email: 'super_admin@saasable.io',
      password: 'Super@123'
    }
  });

  const onSubmit = (data) => {
    setIsProcessing(true);
    setLoginError('');

    // Simulate login
    setTimeout(() => {
      setIsProcessing(false);
      navigate('/dashboard'); // redirect after success
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-3">
      {/* Email */}
      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          type="email"
          className={`form-control ${errors.email ? 'is-invalid' : ''} ${inputClass}`}
          placeholder="example@domain.com"
          {...register('email', emailValidation)}
        />
        {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
      </div>

      {/* Password */}
      <div className="mb-3">
        <label className="form-label">Password</label>
        <div className="input-group">
          <input
            type={isPasswordVisible ? 'text' : 'password'}
            className={`form-control ${errors.password ? 'is-invalid' : ''} ${inputClass}`}
            placeholder="Enter your password"
            {...register('password', passwordValidation)}
          />
          <button type="button" className="btn btn-outline-secondary" onClick={() => setIsPasswordVisible(!isPasswordVisible)}>
            {isPasswordVisible ? 'Hide' : 'Show'}
          </button>
        </div>
        {errors.password && <div className="invalid-feedback d-block">{errors.password.message}</div>}
        <div className="text-end mt-1">
          <a href="#" className="small text-decoration-none">
            Forgot Password?
          </a>
        </div>
      </div>

      {/* Submit */}
      <button type="submit" style={{ backgroundColor: '#911fc9' }} className="btn btn-primary w-100 rounded-0" disabled={isProcessing}>
        {isProcessing ? (
          <>
            <span className="spinner-border spinner-border-sm me-2"></span>
            Signing In...
          </>
        ) : (
          'Sign In'
        )}
      </button>

      {/* Error Alert */}
      {loginError && (
        <div className="alert alert-danger mt-3" role="alert">
          {loginError}
        </div>
      )}
    </form>
  );
}

AuthLogin.propTypes = {
  inputClass: PropTypes.string
};

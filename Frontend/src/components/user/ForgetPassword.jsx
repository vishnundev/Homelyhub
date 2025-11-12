// src/components/user/ForgetPassword.jsx

import React, { useState } from 'react';
import { axiosInstance } from '../../utils/axios';
import { toast } from 'react-hot-toast';
import '../../css/Login.css';
import '../../css/ForgetPassword.css';

const ForgetPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axiosInstance.post('/rent/user/forgotPassword', { email });
      toast.success('Password reset link sent to your email!');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="wrapper">
      <form onSubmit={handleSubmit}>
        <h1 className="password_title">Forgot Password</h1>
        <div className="form-group">
          <label htmlFor="email_field">Enter Email</label>
          <input
            type="email"
            id="email_field"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="btn btn-block py-3 password-btn"
          disabled={loading}
        >
          {loading ? 'Sending...' : 'Send Reset Link'}
        </button>
      </form>
    </div>
  );
};

export default ForgetPassword;

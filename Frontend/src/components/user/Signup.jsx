// src/components/user/Signup.jsx

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { signupUser } from "../../store/User/user-action";
import "../../css/Login.css";

const Signup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== passwordConfirm) {
      setError("Passwords do not match!");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const resultAction = await dispatch(signupUser({
        name,
        email,
        phoneNumber,
        password,
        passwordConfirm,
      }));

      if (signupUser.fulfilled.match(resultAction)) {
        navigate("/");
      }
    } catch (err) {
      toast.error("An unexpected registration error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
         <div className="auth-banner">
          <h2>Join HomelyHub</h2>
          <p>Discover and book unique places to stay.</p>
        </div>
        <div className="auth-form-wrapper">
          <form onSubmit={handleSubmit}>
            <h1>Create Account</h1>
            
            <div className="input-group">
                <span className="material-symbols-outlined">person</span>
                <input type="text" className="form-control" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>

            <div className="input-group">
                <span className="material-symbols-outlined">mail</span>
                <input type="email" className="form-control" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>

            <div className="input-group">
                <span className="material-symbols-outlined">phone</span>
                <input type="tel" className="form-control" placeholder="Phone Number" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} required />
            </div>

            <div className="input-group">
                <span className="material-symbols-outlined">lock</span>
                <input type="password" className={`form-control ${error ? 'is-invalid' : ''}`} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            
            <div className="input-group">
                <span className="material-symbols-outlined">lock</span>
                <input type="password" className={`form-control ${error ? 'is-invalid' : ''}`} placeholder="Confirm Password" value={passwordConfirm} onChange={(e) => setPasswordConfirm(e.target.value)} required />
            </div>

            {error && <div className="text-danger text-center mb-3">{error}</div>}

            <button type="submit" className="btn btn-primary auth-button" disabled={loading}>
              {loading ? (
                <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
              ) : (
                "REGISTER"
              )}
            </button>

            <div className="auth-switch">
              Already have an account? <Link to="/login">Login</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
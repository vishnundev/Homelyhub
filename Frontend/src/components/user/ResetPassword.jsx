// src/components/user/ResetPassword.jsx

import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { axiosInstance } from '../../utils/axios';
import toast from 'react-hot-toast';
import '../../css/Login.css';
import '../../css/ForgetPassword.css';

const ResetPassword = () => {
    const [password, setPassword] = useState('');
    const [passwordConfirm, setPasswordConfirm] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const { token } = useParams();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== passwordConfirm) {
            return toast.error("Passwords do not match!");
        }
        setLoading(true);
        try {
            await axiosInstance.patch(`/rent/user/resetPassword/${token}`, { password, passwordConfirm });
            toast.success('Password reset successfully! Please log in.');
            navigate('/login');
        } catch (error) {
            toast.error(error.response?.data?.error || 'Invalid or expired token.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="wrapper">
            <form onSubmit={handleSubmit}>
                <h1 className="password_title">Reset Password</h1>
                <div className="form-group">
                    <label htmlFor="password_field">New Password</label>
                    <input
                        type="password"
                        id="password_field"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="confirm_password_field">Confirm New Password</label>
                    <input
                        type="password"
                        id="confirm_password_field"
                        className="form-control"
                        value={passwordConfirm}
                        onChange={(e) => setPasswordConfirm(e.target.value)}
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="btn btn-block py-3 password-btn"
                    disabled={loading}
                >
                    {loading ? 'Resetting...' : 'Set New Password'}
                </button>
            </form>
        </div>
    );
};

export default ResetPassword;
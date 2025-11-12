// src/components/user/Profile.jsx

import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { updateUserProfile, updateUserPassword } from "../../store/User/user-action";
import LoadingSpinner from "../LoadingSpinner";
import "../../css/Profile.css";

const Profile = () => {
    const dispatch = useDispatch();
    const { user, loading: userLoading } = useSelector((state) => state.user);

    // States for profile info form
    const [name, setName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [avatar, setAvatar] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState("");

    // States for password form
    const [passwordCurrent, setPasswordCurrent] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [passwordConfirm, setPasswordConfirm] = useState("");

    const [isProfileSubmitting, setIsProfileSubmitting] = useState(false);
    const [isPasswordSubmitting, setIsPasswordSubmitting] = useState(false);

    useEffect(() => {
        if (user) {
            setName(user.name);
            setPhoneNumber(user.phoneNumber);
            setAvatarPreview(user.avatar?.url || "");
        }
    }, [user]);

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setIsProfileSubmitting(true);

        const formData = new FormData();
        formData.append("name", name);
        formData.append("phoneNumber", phoneNumber);
        if (avatar) {
            formData.append("avatar", avatar);
        }

        await dispatch(updateUserProfile(formData));
        setIsProfileSubmitting(false);
    };

    const handleUpdatePassword = async (e) => {
        e.preventDefault();
        if (newPassword !== passwordConfirm) {
            toast.error("New passwords do not match.");
            return;
        }
        setIsPasswordSubmitting(true);
        await dispatch(updateUserPassword({
            passwordCurrent,
            password: newPassword,
            passwordConfirm,
        }));
        
        // Clear fields regardless of success or failure, as component will re-render or user logs out
        setPasswordCurrent("");
        setNewPassword("");
        setPasswordConfirm("");
        setIsPasswordSubmitting(false);
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAvatar(file);
            setAvatarPreview(URL.createObjectURL(file));
        }
    };

    if (userLoading) return <LoadingSpinner />;
    if (!user) return <h2 className="text-center mt-5">Please log in to view your profile.</h2>;

    return (
        <div className="profile-container">
            <div className="profile-header">
                <h2>My Profile</h2>
            </div>

            <div className="profile-card">
                <form onSubmit={handleUpdateProfile}>
                    <h3>Account Information</h3>
                    <div className="profile-avatar-section">
                        <img src={avatarPreview} className="avatar-preview" alt="Avatar Preview" />
                        <div className="custom-file">
                            <input type="file" className="custom-file-input" id="customFile" accept="image/*" onChange={handleAvatarChange} />
                            <label className="custom-file-label" htmlFor="customFile">Choose a new photo</label>
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="name_field">Name</label>
                        <input type="text" id="name_field" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email_field">Email</label>
                        <input type="email" id="email_field" className="form-control" value={user.email} disabled />
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone_field">Phone</label>
                        <input type="tel" id="phone_field" className="form-control" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} required />
                    </div>
                    <button type="submit" className="btn btn-primary btn-block" disabled={isProfileSubmitting}>
                        {isProfileSubmitting ? "Saving..." : "Save Profile Changes"}
                    </button>
                </form>
            </div>
            
            <div className="profile-card">
                <form onSubmit={handleUpdatePassword}>
                    <h3>Change Password</h3>
                    <div className="form-group">
                        <label htmlFor="current_password_field">Current Password</label>
                        <input type="password" id="current_password_field" className="form-control" value={passwordCurrent} onChange={(e) => setPasswordCurrent(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="new_password_field">New Password</label>
                        <input type="password" id="new_password_field" className="form-control" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="confirm_password_field">Confirm New Password</label>
                        <input type="password" id="confirm_password_field" className="form-control" value={passwordConfirm} onChange={(e) => setPasswordConfirm(e.target.value)} required />
                    </div>
                    <button type="submit" className="btn btn-primary btn-block" disabled={isPasswordSubmitting}>
                        {isPasswordSubmitting ? "Updating..." : "Update Password"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Profile;
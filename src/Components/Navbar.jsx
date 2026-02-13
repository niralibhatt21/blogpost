import React, { useState, useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ConformationModel from './ConformationModel';
import EditProfileModel from './EditProfileModel';
import ModeContext from '../context/modeContext';
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();
    const ctx = useContext(ModeContext);

    const loggedInUserData = JSON.parse(localStorage.getItem('loginData')) || {};

    const [showModal, setShowModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);

    const userInitial = loggedInUserData?.role?.charAt(0).toUpperCase() || '?';

    const logoutHandler = () => {
        localStorage.removeItem("loginData");
        setShowModal(false);
        toast.success("Logged out successfully");

        setTimeout(() => {
            navigate("/login");
        }, 1500);
    };

    const hideModalHandler = () => {
        setShowModal(false);
    };

    const showModalHandler = () => {
        setShowModal(true);
    };

    return (
        <>
            <nav className={`Navbar ${ctx.mode === "dark" ? "nav-dark" : "nav-light"}`}>
                <h2 className="blog">BlogPost</h2>

                <ul>
    <li>
        <NavLink to="/" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Home
        </NavLink>
    </li>

    <li>
        <NavLink to="/explore-posts" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Explore Posts
        </NavLink>
    </li>

    {/* Logic for New Post - Unchanged */}
    {loggedInUserData.role === 'Admin' && (
        <li>
            <NavLink to="/new-post" className={({ isActive }) => (isActive ? "active-link" : "")}>
                New Post
            </NavLink>
        </li>
    )}

    {/* Logic for Manage Users - Added using your same pattern */}
    {loggedInUserData.role === 'Admin' && (
        <li>
            <NavLink to="/manage-users" className={({ isActive }) => (isActive ? "active-link" : "")}>
                Manage Users
            </NavLink>
        </li>
    )}

    <li>
        <button className="logout-btn" onClick={showModalHandler} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', font: 'inherit' }}>
            Logout
        </button>
    </li>
</ul>
                <div className="nav-right">
                    <div className="mode-toggle" onClick={ctx.toggleMode} style={{ cursor: 'pointer' }}>
                        {ctx.mode === "dark" ? <MdLightMode /> : <MdDarkMode />}
                        <span>{ctx.mode === "dark" ? " Light" : " Dark"}</span>
                    </div>

                    <div
                        className="user-initial"
                        onClick={() => setShowEditModal(true)}
                        title={loggedInUserData?.role}
                        style={{ cursor: 'pointer' }}
                    >
                        {userInitial}
                    </div>
                </div>
            </nav>

            <ToastContainer position="top-right" autoClose={1500} />

            {showEditModal && (
                <EditProfileModel
                    onClose={() => setShowEditModal(false)}
                    userId={loggedInUserData?.id}
                />
            )}

            {showModal && (
                <ConformationModel
                    title="Logout?"
                    desc="You are about to log out, are you sure?"
                    onClose={hideModalHandler}
                    onConfirm={logoutHandler}
                    confirmBtnText="Logout"
                />
            )}
        </>
    );
};

export default Navbar;
import React, { useState } from "react";
import "./Header.css";
import LoginModal from "./pages/Login";
import { startLogin, startBreak, endBreak, logout, getWorkingHours } from "./Utils/workTracker";

function Header() {
    const [showLogin, setShowLogin] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
    const [userName, setUserName] = useState(localStorage.getItem("userName") || "");
    const [isOnBreak, setIsOnBreak] = useState(false);

    const handleLoginSuccess = () => {
        setShowLogin(false);
        setIsLoggedIn(true);
        setUserName(localStorage.getItem("userName"));
        startLogin(); // ✅ track login time
    };

    const handleLogout = () => {
        logout();
        setIsLoggedIn(false);
        setUserName("");
    };

    const handleBreak = () => {
        if (isOnBreak) {
            endBreak();
            setIsOnBreak(false);
        } else {
            startBreak();
            setIsOnBreak(true);
        }
    };

    return (
        <header className="header">
            <div className="header-left">
                <h1 className="logo">DashBoard</h1>
            </div>

            <div className="header-right">
                <nav className="nav-links">
                    <a href="/jobs">💼 Jobs</a>
                    <a href="/internships">📚 Internships</a>
                    <a href="/career-guidance">🎯 Career Guidance</a>
                    <a href="/profile"><span className="user-name">👤 {userName}</span></a>
                </nav>

                <div className="user-actions">
                    <input type="text" placeholder="Search..." className="search-bar" />
                    <button className="btn">🔔</button>
                    {isLoggedIn ? (
                        <>
                            <span className="login-time">⏰ {getWorkingHours()} hrs</span>
                            <button className="btn" onClick={handleBreak}>
                                {isOnBreak ? "Resume" : "Break"}</button>
                            <button className="btn" onClick={handleLogout}>Logout</button>
                        </>
                    ) : (
                        <button className="btn" onClick={() => setShowLogin(true)}>Login</button>
                    )}
                </div>
            </div>

            {showLogin && (
                <LoginModal
                    onClose={() => setShowLogin(false)}
                    onLoginSuccess={handleLoginSuccess}
                />
            )}
        </header>
    );
}

export default Header;
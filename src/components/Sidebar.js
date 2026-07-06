import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
    return (
        <nav className="sidebar">
            <h2 className="logo"></h2>
            <ul className="menu">
                <li>
                    <NavLink to="/" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
                        📊 Overview
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/customers" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
                        👤 Customers
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/reports" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
                        📑 Reports
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/settings" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
                        ⚙️ Settings
                    </NavLink>
                </li>

            </ul>
        </nav>
    );
}

export default Sidebar;
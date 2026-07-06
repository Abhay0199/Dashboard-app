import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./Header";
import Content from "./Content";
import "./App.css";
import Login from "./pages/Login";
import Customers from "./pages/Customers";

function App() {
  return (
    <div className="app-container">
      <Header />

      <div className="body-container">
        {/* Sidebar 10% */}
        <div className="sidebar">
          <Sidebar />
        </div>

        {/* Content 90% */}
        <div className="content-container">

          <Routes>
            <Route path="/" element={<Content />} />
            <Route path="/customers" element={<Customers />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
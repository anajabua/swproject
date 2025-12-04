import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Conversations from "./pages/Conversations";
import Calendars from "./pages/Calendars";
import Contacts from "./pages/Contacts";
import Marketing from "./pages/Marketing";
import Automation from "./pages/Automation";
import Settings from "./pages/Settings";  

import "./style.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="container">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="logo">
            <img src="https://via.placeholder.com/120x40?text=LOGO" alt="Logo" />
          </div>

          <div className="account">
            <div className="account-info">
              <strong>Demo Account</strong><br />
              <span>Demo CITY</span>
            </div>
          </div>

          <input type="text" className="search" placeholder="🔍 Search" />

          <nav className="menu">
            <NavLink to="/dashboard" className={({ isActive }) => isActive ? "active" : ""}>
              <i className="fa-solid fa-table-columns"></i> Dashboard
            </NavLink>
            <NavLink to="/conversations" className={({ isActive }) => isActive ? "active" : ""}>
              <i className="fa-regular fa-comment-dots"></i> Conversations
            </NavLink>
            <NavLink to="/calendars" className={({ isActive }) => isActive ? "active" : ""}>
              <i className="fa-regular fa-calendar"></i> Calendars
            </NavLink>
            <NavLink to="/contacts" className={({ isActive }) => isActive ? "active" : ""}>
              <i className="fa-regular fa-address-book"></i> Contacts
            </NavLink>
            <NavLink to="/marketing" className={({ isActive }) => isActive ? "active" : ""}>
              <i className="fa-solid fa-bullhorn"></i> Marketing
            </NavLink>
            <NavLink to="/automation" className={({ isActive }) => isActive ? "active" : ""}>
              <i className="fa-solid fa-play"></i> Automation
            </NavLink>
             <NavLink to="/settings" className={({ isActive }) => isActive ? "active" : ""}>
              <i className="fa-solid fa-gear"></i> Settings
            </NavLink>
          </nav>

          <div className="settings">
            <a href="#"><i className="fa-solid fa-gear"></i> Settings</a>
          </div>
        </aside>

        {/* Main Content rendered by React Router */}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/conversations" element={<Conversations />} />
          <Route path="/calendars" element={<Calendars />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/marketing" element={<Marketing />} />
          <Route path="/automation" element={<Automation />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <img src="/assets/your-logo.png" alt="Logo" />
      </div>

      <div className="account">
        <strong>Demo Account</strong>
        <span>Demo CITY</span>
      </div>

      <input type="text" className="search" placeholder="🔍 Search" />

      <nav className="menu">
        <NavLink to="/dashboard"><i className="fa-solid fa-table-columns"></i> Dashboard</NavLink>
        <NavLink to="/conversations"><i className="fa-regular fa-comment-dots"></i> Conversations</NavLink>
        <NavLink to="/calendars"><i className="fa-regular fa-calendar"></i> Calendars</NavLink>
        <NavLink to="/contacts"><i className="fa-regular fa-address-book"></i> Contacts</NavLink>
        <NavLink to="/marketing"><i className="fa-solid fa-bullhorn"></i> Marketing</NavLink>
        <NavLink to="/automation"><i className="fa-solid fa-play"></i> Automation</NavLink>
      </nav>

      <div className="settings">
        <a href="#"><i className="fa-solid fa-gear"></i> Settings</a>
      </div>
    </aside>
  );
}
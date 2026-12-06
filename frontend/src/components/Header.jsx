import { Bell, Search, UserCircle } from "lucide-react";

export default function Header({ title, user }) {
  return (
    <header className="header">
      <div className="header-title">
        <h2>{title}</h2>
        <p>Welcome back, {user.name}!</p>
      </div>

      <div className="header-actions">
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search..." />
        </div>

        <button type="button" className="notification-button">
          <Bell size={21} />
          <span className="notification-dot"></span>
        </button>

        <div className="admin-profile">
          <UserCircle size={35} />
          <div>
            <strong>{user.name}</strong>
            <small>{user.role === "admin" ? "Administrator" : "Teacher"}</small>
          </div>
        </div>
      </div>
    </header>
  );
}
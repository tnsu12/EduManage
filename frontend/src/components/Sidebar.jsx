import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  FileText,
  Settings,
  LogOut,
  School,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Students", icon: Users },
  { name: "Teachers", icon: GraduationCap },
  { name: "Classes", icon: BookOpen },
  { name: "Attendance", icon: ClipboardCheck },
  { name: "Results", icon: FileText },
];

export default function Sidebar({ active, onNavigate, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <School size={30} />
        <h2>EduManage</h2>
      </div>

      <p className="menu-label">MAIN MENU</p>

      <nav className="sidebar-menu">
        {menuItems.map(({ name, icon: Icon }) => (
          <button
            key={name}
            type="button"
            className={name === active ? "menu-item active" : "menu-item"}
            onClick={() => onNavigate(name)}
          >
            <Icon size={20} />
            <span>{name}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <button type="button" className="menu-item">
          <Settings size={20} />
          <span>Settings</span>
        </button>
        <button type="button" className="menu-item" onClick={onLogout}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
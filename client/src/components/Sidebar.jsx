
import { NavLink } from 'react-router-dom';
import Logo from './Logo.jsx';

import {
    LayoutDashboard,
    FolderKanban,
    ListTodo,
    CalendarDays,
    Settings,
} from 'lucide-react';

function Sidebar() {

    const linkStyle = ({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-4 py-3 mb-2 transition-colors ${isActive
            ? "bg-blue-600 text-white"
            : "text-slate-300 hover:bg-slate-800"
        }`;

    return(
        <div className="w-64 min-h-screen bg-slate-900 p-5 text-white flex flex-col">

            <div className="px-4 py-5 border-b border-slate-800">
                <Logo />
            </div>

            <nav className="flex-1">

                <NavLink to="/dashboard" className={linkStyle}>
                    <LayoutDashboard size={20} />
                    Dashboard
                </NavLink>

                <NavLink to="/projects" className={linkStyle}>
                    <FolderKanban size={20} />
                    Projects
                </NavLink>

                <NavLink to="/tasks" className={linkStyle}>
                    <ListTodo size={20} />
                    All Tasks
                </NavLink>

                <NavLink to="/schedule" className={linkStyle}>
                    <CalendarDays size={20} />
                    My Schedule
                </NavLink>

            </nav>

            <NavLink to="/settings" className={linkStyle}>
                <Settings size={20} />
                Settings
            </NavLink>

        </div>
    );
}

export default Sidebar;  
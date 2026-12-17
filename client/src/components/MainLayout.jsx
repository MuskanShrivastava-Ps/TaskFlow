import Sidebar from "./Sidebar.jsx";
import { Outlet } from "react-router-dom";

function MainLayout() {
    return (
        <div className="flex h-screen overflow-hidden bg-slate-950">
            <aside className="w-64 h-screen shrink-0">
                <Sidebar />
            </aside>

            <main className="flex-1 min-w-0 h-screen overflow-y-auto p-6">
                <Outlet />
            </main>
        </div>
    );
}

export default MainLayout;   
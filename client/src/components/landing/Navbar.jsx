import { useNavigate } from 'react-router-dom';
import Logo from '../Logo.jsx';

function Navbar() {
    const navigate = useNavigate();

    return (
        <nav className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 bg-[#0B1220] border-b border-slate-800">
            <Logo />

            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate('/login')}
                    className="px-4 py-2 text-slate-300 hover:text-white transition-colors"
                >
                    Login
                </button>

                <button
                    onClick={() => navigate('/register')}
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold transition-colors"
                >
                    Sign Up
                </button>
            </div>
        </nav>
    );
}

export default Navbar;   
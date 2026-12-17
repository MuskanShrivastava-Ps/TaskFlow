import { useNavigate } from 'react-router-dom';
import Logo from '../Logo.jsx';
import { ArrowUp } from 'lucide-react';

function Footer(){
    const navigate = useNavigate();

    return (
        <footer className="bg-[#0B1220] border-t border-slate-800 px-6 md:px-12 pt-12 pb-6">

            <div className="max-w-6xl mx-auto">

                <div className="flex flex-col md:flex-row justify-between gap-10 pb-10">

                    <div className="max-w-sm">
                        <Logo />

                        <p className="text-slate-400 text-sm leading-relaxed mt-5">
                            TaskFlow helps you organize projects, manage tasks
                            and plan your work efficiently — all in one place.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => navigate('/login')}
                                className="text-slate-400 hover:text-blue-400 text-sm text-left transition-colors"
                            >
                                Login
                            </button>

                            <button
                                onClick={() => navigate('/register')}
                                className="text-slate-400 hover:text-blue-400 text-sm text-left transition-colors"
                            >
                                Create Account
                            </button>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">
                            Our Features
                        </h3>

                        <div className="flex flex-col gap-3 text-sm text-slate-400">
                            <span>Project Management</span>
                            <span>Task Management</span>
                            <span>Schedule Planning</span>
                        </div>
                    </div>

                </div>

                <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

                    <p className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} TaskFlow. All rights reserved.
                    </p>

                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="flex items-center gap-2 text-slate-400 hover:text-blue-400 text-sm transition-colors"
                    >
                        Back to top
                        <ArrowUp size={16} />
                    </button>

                </div>

            </div>
        </footer>
    );
}

export default Footer;  
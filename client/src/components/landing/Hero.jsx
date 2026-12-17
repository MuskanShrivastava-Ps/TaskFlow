import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FolderKanban, CalendarDays } from 'lucide-react';

function Hero(){
    const navigate = useNavigate();

    return (
        <section className="relative overflow-hidden min-h-[85vh] flex flex-col items-center justify-center text-center px-6 py-12 bg-gradient-to-b from-[#101D38] via-[#0B1428] to-[#080D1A]">

            <div className="max-w-4xl relative z-10">

                <span className="inline-block px-4 py-2 mb-7 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium">
                    YOUR PERSONAL WORKSPACE
                </span>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                    Organize Your Work.
                    <span className="block text-blue-400 mt-2">
                        Achieve More.
                    </span>
                </h1>

                <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto mt-7 leading-relaxed">
                    Manage your projects, organize daily tasks, plan your schedule
                    and track your progress — all from one simple workspace.
                </p>

                <button
                    onClick={() => navigate('/register')}
                    className="mt-9 inline-flex items-center gap-2 px-7 py-3.5 bg-blue-600 hover:bg-blue-500 rounded-xl text-white font-semibold transition-colors"
                >
                    Get Started
                    <ArrowRight size={19} />
                </button>
            </div>
        </section>
    );
}

export default Hero;  
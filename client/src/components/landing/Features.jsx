import { FolderKanban, CheckCircle2, CalendarDays } from 'lucide-react';

function Features() {
    const features = [
        {
            icon: FolderKanban,
            title: 'Project Management',
            description: 'Create projects, organize your work and manage everything in one place.'
        },
        {
            icon: CheckCircle2,
            title: 'Task Management',
            description: 'Create tasks, set priorities and track your daily progress.'
        },
        {
            icon: CalendarDays,
            title: 'Schedule Planning',
            description: 'Manage deadlines and keep track of your upcoming tasks.'
        }
    ];

    return (
        <section className="px-6 md:px-12 py-20 bg-[#080D1A]">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                        Everything You Need to Stay Organized
                    </h2>
                    <p className="text-slate-400 mt-4">
                        Simple tools to manage your work more efficiently.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={index}
                                className="p-7 rounded-xl bg-[#111C32] border border-slate-800 hover:border-blue-500/50 transition-colors"
                            >
                                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-500/10 mb-5">
                                    <Icon size={26} className="text-blue-400" />
                                </div>

                                <h3 className="text-xl font-semibold text-white">
                                    {feature.title}
                                </h3>

                                <p className="text-slate-400 mt-3 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Features;
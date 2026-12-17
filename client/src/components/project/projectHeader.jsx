function ProjectHeader({ project, tasks }) {

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        (task) => task.status === 'done'
    ).length;

    const remainingTasks = totalTasks - completedTasks;

    return (
        <div className="bg-slate-900 rounded-xl p-6 space-y-5">

            <div className="flex items-center gap-3">

                <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: project.color }}
                />

                <h1 className="text-2xl font-bold text-white">
                    {project.name}
                </h1>

            </div>

            <p className="text-slate-400">
                {project.description || "No description provided"}
            </p>

            <div className="grid grid-cols-3 gap-4">

                <div>
                    <p className="text-2xl font-bold text-white">
                        {totalTasks}
                    </p>
                    <p className="text-sm text-slate-400">
                        Total Tasks
                    </p>
                </div>

                <div>
                    <p className="text-2xl font-bold text-green-400">
                        {completedTasks}
                    </p>
                    <p className="text-sm text-slate-400">
                        Completed
                    </p>
                </div>

                <div>
                    <p className="text-2xl font-bold text-blue-400">
                        {remainingTasks}
                    </p>
                    <p className="text-sm text-slate-400">
                        Remaining
                    </p>
                </div>

            </div>

           </div>
    );
}

export default ProjectHeader;  
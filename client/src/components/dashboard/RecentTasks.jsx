
function RecentTasks({ updatedTasks, projects }) {

    return (
        <div className="bg-slate-900 rounded-xl p-5">

            <h2 className="text-xl font-semibold text-white mb-5">
                Recently Updated Tasks
            </h2>

            <div className="space-y-4">

                {updatedTasks.length === 0 ? (
                    <p className="text-slate-400">No recently updated tasks</p>
                ) : 
                (updatedTasks.map((task) => {

                    const formattedDate = new Date(task.updatedAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                    });

                const project = projects.find((project)=> project._id===task.project);

                return(<div
                    key={task._id}
                    className="flex justify-between items-center border-b border-slate-800 pb-4"
                >
                    <div>
                        <h3 className="text-white font-medium">
                            {task.title}
                        </h3>

                        <p className="text-sm text-slate-400 mt-1">
                            {project.name}
                        </p>
                    </div>

                    <div className="flex flex-col items-end gap-1">
                        <span className="text-sm text-slate-500">{formattedDate}</span>
                        <span className="text-sm text-blue-400">{task.status}</span>
                    </div>
                </div>)
                }))
                }

            </div>

        </div>
    );
}

export default RecentTasks;  
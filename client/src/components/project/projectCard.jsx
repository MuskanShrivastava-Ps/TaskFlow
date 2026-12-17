function ProjectCard({ project, tasks, onEdit, onDelete, onView }){

    const projectTasks = tasks.filter((task) =>
        (task.project?._id || task.project) === project._id
    );

    const completedTasks = projectTasks.filter((task) =>
        task.status === 'done'
    );

    const percentage = projectTasks.length === 0
        ? 0
        : Math.round((completedTasks.length / projectTasks.length) * 100);

    const createdDate = new Date(project.createdAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });

    return(
        <div className="bg-slate-900 rounded-xl p-5">
            <div className="flex items-start gap-3">
                <div
                    className="w-3 h-3 rounded-full mt-2 border-2 border-white"
                    style={{ backgroundColor: project.color }}
                />

                <div>
                    <h2 className="text-lg font-semibold text-white">
                        {project.name}
                    </h2>

                    <p className="text-sm text-slate-400 mt-1">
                        {project.description || "No description provided"}
                    </p>
                </div>
            </div>

            <div className="mt-6">

                <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-400">
                        Tasks completed
                    </span>

                    <span className="text-white font-medium">
                        {completedTasks.length} / {projectTasks.length}
                    </span>
                </div>

                <div className="w-full bg-slate-700 rounded-full h-2">
                    <div
                        className="h-2 rounded-full bg-blue-500"
                        style={{ width: `${percentage}%`}}
                    />
                </div>

                <p className="text-sm text-slate-400 mt-2">
                    {percentage}% completed
                </p>
            </div>

            <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-700">

                <p className="text-sm text-slate-400">
                    Created: {createdDate}
                </p>

                <div className="flex gap-3">
                    <button onClick={onEdit} className="text-blue-400 hover:text-blue-300">
                        Edit
                    </button>

                    <button onClick={onDelete} className="text-red-400 hover:text-red-300">
                        Delete
                    </button>

                    <button onClick={onView} className="text-white hover:text-blue-300">
                        View Details
                    </button>
                </div>

            </div>
        </div>
    );
}

export default ProjectCard;    
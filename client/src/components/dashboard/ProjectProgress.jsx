
function ProjectProgress({projects, tasks}) {

    return (
        <div className="bg-slate-900 rounded-xl p-5">

            <h2 className="text-xl font-semibold text-white mb-5">
                Project Progress
            </h2>

            <div className="space-y-6">
                {projects.length === 0 ? (
                    <p className="text-slate-400">No projects created yet</p>
                ) : (
                projects.map((project) => {


                    const totalTasks = tasks.filter((task)=>
                        task.project === project._id
                    );

                    const completedTasks = totalTasks.filter((task)=>
                        task.status === "done"
                    );

                    const percentage = totalTasks.length === 0
                        ? 0
                        : Math.round(
                            (completedTasks.length / totalTasks.length) * 100
                        );

                    return (
                        <div key={project._id}>
                            <div className="flex justify-between mb-2">
                                <h3 className="text-white font-medium">
                                    {project.name}
                                </h3>

                                <span className="text-blue-400 font-semibold">
                                    {percentage}%
                                </span>
                            </div>

                            <div className="w-full bg-slate-700 rounded-full h-2">
                                <div
                                    className="bg-blue-500 h-2 rounded-full"
                                    style={{ width: `${percentage}%` }}
                                />
                            </div>

                            <p className="text-slate-400 text-sm mt-2">
                                {completedTasks.length} of {totalTasks.length} tasks completed
                            </p>
                        </div>
                    );
                }))}
            </div>

        </div>
    );
}

export default ProjectProgress;


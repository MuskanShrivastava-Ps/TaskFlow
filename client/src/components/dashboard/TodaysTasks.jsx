
function TodayTasks({tasks}) {

    return(
        <div className="bg-slate-900 rounded-xl p-5 mt-6">

            <div className="flex justify-between items-center mb-5">
                <h2 className="text-xl font-semibold text-white">
                    Today's Tasks
                </h2>

                <span className="text-sm text-slate-400">
                    {tasks.length} Tasks
                </span>
            </div>

            <div className="space-y-4">
                {tasks.length === 0 ? (
                    <p className="text-slate-400">No tasks due today.</p>
                ) : (
                    tasks.map((task, index) => {

                        const formattedDate = new Date(task.dueDate).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                        });

                        return (<div
                            key={index}
                            className="flex justify-between items-center border-b border-slate-800 pb-4"
                        >
                            <div>
                                <h3 className="text-white font-medium">
                                    {task.title}
                                </h3>

                                <p className="text-sm text-slate-400 mt-1">
                                    DueOn {formattedDate} · {task.priority} Priority
                                </p>
                            </div>

                            <span className="text-sm text-blue-400">
                                {task.status}
                            </span>
                        </div>)
                    })
                )}
            </div>

        </div>
    );
}

export default TodayTasks;   
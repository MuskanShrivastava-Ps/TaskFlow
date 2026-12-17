import { RotateCcw, CheckCircle } from 'lucide-react';

function ProjectTaskCard({ task, onDelete, onEdit, onToggleComplete}){

    const dueDate = task.dueDate
        ? new Date(task.dueDate).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        })
        : 'No due date';

    const statusColors = {
        todo: 'bg-slate-700 text-slate-300',
        'in-progress': 'bg-blue-500/20 text-blue-400',
        done: 'bg-green-500/20 text-green-400'
    };

    const priorityColors = {
        low: 'bg-slate-700 text-slate-300',
        medium: 'bg-yellow-500/20 text-yellow-400',
        high: 'bg-red-500/20 text-red-400'
    };

    return (
        <div className="bg-slate-900 rounded-xl p-5 border border-slate-800">

            <div className="flex items-start justify-between">

                <div>
                    <h3 className="text-lg font-semibold text-white">
                        {task.title}
                    </h3>

                    <p className="text-sm text-slate-400 mt-1">
                        {task.description || "No description provided"}
                    </p>
                </div>

                <span className={`text-xs px-3 py-1 rounded-full ${statusColors[task.status]}`}>
                    {task.status}
                </span>

            </div>

            <div className="flex items-center justify-between mt-5">

                <span className={`text-xs px-3 py-1 rounded-full ${priorityColors[task.priority]}`}>
                    {task.priority} priority
                </span>

                <p className="text-sm text-slate-400">
                    Due: {dueDate}
                </p>

            </div>

            <div className="flex justify-end gap-4 mt-5 pt-4 border-t border-slate-700">

                <button
                    onClick={() => onToggleComplete(task)}
                    className={`mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${task.status === 'done'
                        ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        : 'bg-green-500/15 text-green-400 hover:bg-green-500/25'
                        }`}
                >
                    {task.status === 'done' ? (
                        <>
                            <RotateCcw size={16} />
                            Mark Incomplete
                        </>
                    ) : (
                        <>
                            <CheckCircle size={16} />
                            Mark Complete
                        </>
                    )}
                </button>

                <button
                    onClick={() => onEdit(task)}
                    className="text-blue-400 hover:text-blue-300 text-sm"
                >
                    Edit
                </button>

                <button
                    onClick={() => onDelete(task._id)}
                    className="text-red-400 hover:text-red-300 text-sm"
                >
                    Delete
                </button>

            </div>

        </div>
    );
}

export default ProjectTaskCard;    
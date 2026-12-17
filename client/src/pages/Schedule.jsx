import { useCallback, useEffect, useState } from 'react';
import api from '../api/axio.js';
import CreateTask from '../components/project/CreateTask.jsx';
import { RotateCcw, CheckCircle } from 'lucide-react';

function Schedule() {

    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showTaskForm, setShowTaskForm] = useState(false);
    const [projects, setProjects] = useState([]);
    const [selectedTask, setSelectedTask] = useState(null);

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const totalDays = new Date(year, month + 1, 0).getDate();

    const startingDay = (firstDay.getDay() + 6) % 7;

    const calendarDays = [];

    // Empty cells before the first day
    for (let i = 0; i < startingDay; i++) {
        calendarDays.push(null);
    }

    // Add all dates of the current month
    for (let day = 1; day <= totalDays; day++) {
        calendarDays.push(day);
    }

    const monthName = currentDate.toLocaleDateString('en-IN', {
        month: 'long',
        year: 'numeric'
    });

    const handlePreviousMonth = () => {
        setCurrentDate(prev =>
            new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
        );
    };

    const handleNextMonth = () => {
        setCurrentDate(prev =>
            new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
        );
    };

    const handleToday = () => {
        const today = new Date();

        setCurrentDate(today);
        setSelectedDate(today);
    };

    const hasTasksOnDate = (day) => {
        const calendarDate = new Date(year, month, day);

        return tasks.some(task => {
            if (!task.dueDate) return false;

            const dueDate = new Date(task.dueDate);

            return (
                dueDate.getFullYear() === calendarDate.getFullYear() &&
                dueDate.getMonth() === calendarDate.getMonth() &&
                dueDate.getDate() === calendarDate.getDate()
            );
        });
    };

    const selectedDateTasks = tasks.filter(task => {
        if (!task.dueDate) return false;

        const dueDate = new Date(task.dueDate);

        return (
            dueDate.getFullYear() === selectedDate.getFullYear() &&
            dueDate.getMonth() === selectedDate.getMonth() &&
            dueDate.getDate() === selectedDate.getDate()
        );
    });

    const getTasks = useCallback(async () => {
        try {
            setLoading(true);
            setError('');

            const [taskResponse, projectResponse] = await Promise.all([
                api.get('/tasks'),
                api.get('/projects')
            ]);

            setTasks(taskResponse.data.tasks);
            setProjects(projectResponse.data.projects);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch data');
        } finally {
            setLoading(false);
        }
    },[]);

    useEffect(() => {
        getTasks();
    }, [getTasks]);

    const handleEditTask = (task) => {
        setSelectedTask(task);
        setShowTaskForm(true);
    };

    async function handleDeleteTask(taskId) {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this task?'
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/tasks/${taskId}`);
            await getTasks();
        } catch (err) {
            setError(err.response?.data?.message || 'Task deletion failed');
        }
    }

    const handleToggleComplete = async (task) => {
        try {
            const newStatus = task.status === 'done' ? 'todo' : 'done';

            await api.patch(`/tasks/${task._id}`, {
                status: newStatus
            });

            getTasks();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update task');
        }
    };

    return (
        <div className="p-6">

            <h1 className="text-2xl font-bold text-white mb-6">
                Schedule
            </h1>

            <div className="bg-slate-900 rounded-xl p-6">

                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-xl font-semibold text-white">
                        {monthName}
                    </h2>

                    <div className="flex items-center gap-3">

                        <button
                            onClick={handleToday}
                            className="px-3 py-2 rounded-lg bg-slate-800 text-white hover:bg-slate-700"
                        >
                            Today
                        </button>

                        <button
                            onClick={handlePreviousMonth}
                            className="p-2 rounded-lg bg-slate-800 text-white hover:bg-slate-700"
                        >
                            ←
                        </button>

                        <button
                            onClick={handleNextMonth}
                            className="p-2 rounded-lg bg-slate-800 text-white hover:bg-slate-700"
                        >
                            →
                        </button>

                    </div>

                </div>

                <div className="grid grid-cols-7 gap-2">

                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                        <div
                            key={day}
                            className="text-center text-slate-400 py-2"
                        >
                          {day}
                        </div>
                    ))}

                    {calendarDays.map((day, index) => {

                        const isSelected =
                            day !== null &&
                            selectedDate.getDate() === day &&
                            selectedDate.getMonth() === month &&
                            selectedDate.getFullYear() === year;

                        return (
                            <button
                                key={index}
                                disabled={day === null}
                                onClick={() => {
                                    setSelectedDate(
                                        new Date(year, month, day)
                                    );
                                }}
                                className={`min-h-16 rounded-lg flex flex-col items-center justify-center gap-1 transition-all duration-200
                                ${day === null
                                        ? 'invisible'
                                        : isSelected
                                            ? 'bg-blue-600 text-white ring-2 ring-blue-400 font-bold shadow-lg shadow-blue-500/20'
                                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                                    }
                                `}
                            >
                                <span>{day}</span>

                                {day !== null && hasTasksOnDate(day) && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                                )}
                            </button>
                        );
                    })}

                </div>

            </div>

            <div className="mt-6 bg-slate-900 rounded-xl p-6">

                <h2 className="text-xl font-semibold text-white mb-4">
                    Tasks for {selectedDate.toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                    })}
                </h2>

                <button
                    onClick={() => {
                        setSelectedTask(null);
                        setShowTaskForm(true);
                    }}
                    className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 mb-4"
                >
                    + Create Task
                </button>


                {error && (
                    <p className="text-red-400 mb-4">
                        {error}
                    </p>
                )}

                {loading && tasks.length === 0 ? (
                    <p className="text-slate-400">
                        Loading tasks...
                    </p>
                ) : !loading && !error && selectedDateTasks.length === 0 ? (
                    <p className="text-slate-400">
                        No tasks scheduled for this date.
                    </p>
                ) : selectedDateTasks.length > 0 ? (
                    <div className="space-y-3">

                        {selectedDateTasks.map(task => (
                            <div
                                key={task._id}
                                className="bg-slate-800 rounded-lg p-4"
                            >

                                <h3 className="text-white font-medium">
                                    {task.title}
                                </h3>

                                {task.description && (
                                    <p className="text-slate-400 text-sm mt-1">
                                        {task.description}
                                    </p>
                                )}

                                <div className="flex gap-3 mt-3 text-sm">

                                    <span className="text-blue-400">
                                        {task.status}
                                    </span>

                                    <span className="text-yellow-400">
                                        {task.priority}
                                    </span>

                                </div>

                                <div className="flex flex-wrap justify-between items-center gap-3 mt-4">

                                    <button
                                        onClick={() => handleToggleComplete(task)}
                                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${task.status === 'done'
                                                ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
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

                                    <div className="flex items-center gap-2">

                                        <button
                                            onClick={() => handleEditTask(task)}
                                            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDeleteTask(task._id)}
                                            className="px-4 py-2 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/25"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>
                ))}

                    </div>
                ) : null}

            </div>

            {showTaskForm && (
                <CreateTask
                    projects={projects}
                    initialDueDate={selectedDate.toLocaleDateString('en-CA')}
                    onClose={() => { setSelectedTask(null) ;setShowTaskForm(false)}}
                    onSuccess={getTasks}
                    task={selectedTask}
                />
            )}

        </div>
    );
}

export default Schedule;   
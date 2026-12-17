
import { useEffect, useState } from 'react';
import api from '../api/axio.js';
import { RotateCcw, CheckCircle } from 'lucide-react';
import CreateTask from '../components/project/CreateTask.jsx';

function Tasks(){
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [projects, setProjects] = useState([]);

    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('all');
    const [priority, setPriority] = useState('all');
    const [projectId, setProjectId] = useState('all');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [sort, setSort] = useState('created-newest');
    const [showTaskForm, setShowTaskForm] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);

    async function getTasks() {
        setLoading(true);
        setError('');

        try {
            const [tasksResponse, projectsResponse] = await Promise.all([
                api.get('/tasks', {
                    params: {
                        search: search || undefined,
                        status: status === 'all' ? undefined : status,
                        priority: priority === 'all' ? undefined : priority,
                        projectId: projectId === 'all' ? undefined : projectId,
                        startDate: startDate || undefined,
                        endDate: endDate || undefined,
                        sort
                    }
                }),
                api.get('/projects')
            ]);

            setTasks(tasksResponse.data.tasks);
            setProjects(projectsResponse.data.projects);
        } catch (err) {
            setError(err.response?.data?.message || 'Data loading failed');
        } finally {
            setLoading(false);
        }
    }

    function handleEditTask(task){
        setSelectedTask(task);
        setShowTaskForm(true);
    }

    async function handleDeleteTask(taskId){
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this task?'
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/tasks/${taskId}`);
            await getTasks();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete task');
        }
    }

    function clearFilters() {
        setSearch('');
        setStatus('all');
        setPriority('all');
        setProjectId('all');
        setStartDate('');
        setEndDate('');
        setSort('created-newest');
    }

    useEffect(() => {
        getTasks();
    }, [search, status, priority, projectId, startDate, endDate, sort]);


    async function handleToggleComplete(task) {
        const newStatus = task.status === 'done' ? 'todo' : 'done';

        try {
            await api.patch(`/tasks/${task._id}`, {
                status: newStatus
            });

            await getTasks();
        } catch (err) {
            setError(err.response?.data?.message || 'Status update failed');
        }
    }


    return(
        <div>
            <h1 className="text-2xl font-bold text-white">All Tasks</h1>

            <p className="text-slate-400 mt-2">
                Manage all your tasks across projects.
            </p>

            <button
                onClick={() => {
                    setSelectedTask(null);
                    setShowTaskForm(true);
                }}
                className="mt-5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
            >
                + Create Task
            </button>

            <div className="mt-6 space-y-4">
                {/* Search and dropdown filters */}
                <div className="flex flex-col md:flex-row gap-3">
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search tasks by title..."
                        className="w-full md:w-96 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none focus:border-blue-500"
                    />

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none focus:border-blue-500"
                    >
                        <option value="all">All Statuses</option>
                        <option value="todo">To Do</option>
                        <option value="in-progress">In Progress</option>
                        <option value="done">Completed</option>
                    </select>

                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none focus:border-blue-500"
                    >
                        <option value="all">All Priorities</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>

                    <select
                        value={projectId}
                        onChange={(e) => setProjectId(e.target.value)}
                        className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none focus:border-blue-500"
                    >
                        <option value="all">All Projects</option>
                        {projects.map((project) => (
                            <option key={project._id} value={project._id}>
                                {project.name}
                            </option>
                        ))}
                    </select>

                    <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                        className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none focus:border-blue-500"
                    >
                        <option value="created-newest">Newest First</option>
                        <option value="created-oldest">Oldest First</option>
                        <option value="due-asc">Due Date: Earliest First</option>
                        <option value="due-desc">Due Date: Latest First</option>
                        <option value="priority-high">Priority: High to Low</option>
                        <option value="priority-low">Priority: Low to High</option>
                    </select>
                </div>

                {/* Date filters and clear button */}
                <div className="flex flex-col md:flex-row md:items-end gap-3">
                    <div className="flex flex-col gap-1">
                        <label className="text-sm text-slate-400">
                            From Date
                        </label>
                        <input
                            type="date"
                            value={startDate}
                            max={endDate || undefined}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none focus:border-blue-500"
                        />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-sm text-slate-400">
                            To Date
                        </label>
                        <input
                            type="date"
                            value={endDate}
                            min={startDate || undefined}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none focus:border-blue-500"
                        />
                    </div>

                    <button
                        onClick={clearFilters}
                        className="text-sm text-blue-400 hover:text-blue-300 py-3"
                    >
                        Clear Filters
                    </button>
                </div>
            </div>

            {error && (
                <p className="text-red-400 mt-6">{error}</p>
            )}

            {loading && tasks.length === 0 ? (
                <p className="text-slate-400 mt-6">Loading tasks...</p>
            ) : !loading && !error && tasks.length === 0 ? (
                <p className="text-slate-400 mt-6">
                    {search ||
                        status !== 'all' ||
                        priority !== 'all' ||
                        projectId !== 'all' ||
                        startDate ||
                        endDate
                        ? 'No tasks match your search or filters.'
                        : 'No tasks created yet.'}
                </p>
            ) : tasks.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    {tasks.map((task) => {
                        const project = projects.find(
                            (project) => project._id === task.project
                        );

                        const dueDate = task.dueDate
                            ? new Date(task.dueDate).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric'
                            })
                            : 'No due date';

                        return (
                            <div
                                key={task._id}
                                className="bg-slate-900 border border-slate-800 rounded-xl p-5"
                            >
                                <h3 className="text-white font-semibold">
                                    {task.title}
                                </h3>

                                <p className="text-slate-400 text-sm mt-2">
                                    {task.description || 'No description provided'}
                                </p>

                                <p className="text-slate-400 text-sm mt-3">
                                    Project: {project?.name || 'Unknown Project'}
                                </p>

                                <div className="flex items-center gap-3 mt-4">
                                    <span className="text-xs bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full">
                                        {task.status}
                                    </span>

                                    <span className="text-xs bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full">
                                        {task.priority} priority
                                    </span>
                                </div>

                                <p className="text-sm text-slate-400 mt-4">
                                    Due: {dueDate}
                                </p>

                                <button
                                    onClick={() => handleToggleComplete(task)}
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
                                    onClick={() => handleEditTask(task)}
                                    className="mt-4 ml-3 px-4 py-2 rounded-full text-sm font-medium bg-blue-500/15 text-blue-400 hover:bg-blue-500/25 transition-all"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDeleteTask(task._id)}
                                    className="mt-4 ml-3 px-4 py-2 rounded-full text-sm font-medium bg-red-500/15 text-red-400 hover:bg-red-500/25 transition-all"
                                >
                                    Delete
                                </button>
                            </div>
                        );
                    })}
                </div>
            ) : null}

            {showTaskForm && (
                <CreateTask
                    projects={projects}
                    task={selectedTask}
                    onClose={() => {
                        setShowTaskForm(false);
                        setSelectedTask(null);
                    }}
                    onSuccess={getTasks}
                />
            )}
        </div>
    );
}

export default Tasks;  
import { useState } from 'react';
import api from '../../api/axio.js';

function CreateTask({ projectId, projects = [], task, onClose, onSuccess, initialDueDate, }) {

    const [title, setTitle] = useState(task?.title || '');
    const [description, setDescription] = useState(task?.description || '');
    const [status, setStatus] = useState(task?.status || 'todo');
    const [priority, setPriority] = useState(task?.priority || 'medium');
    const [selectedProject, setSelectedProject] = useState(
        task?.project || projectId || ''
    );
    const [dueDate, setDueDate] = useState(
        task?.dueDate
            ? new Date(task.dueDate).toISOString().slice(0, 10)
            : initialDueDate || ''
    );

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');


    async function handleSubmit(e){
        e.preventDefault();

        if (!title.trim()){
            setError('Task title is required');
            return;
        }

        if (!selectedProject) {
            setError('Please select a project');
            return;
        }

        if (dueDate){
            const selectedDate = new Date(`${dueDate}T00:00:00`);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {
                setError('Due date cannot be in the past');
                return;
            }
        }

        setError('');
        setSaving(true);

        try {
            const taskData = {
                title: title.trim(),
                description,
                status,
                priority,
                dueDate: dueDate || null,
                project: selectedProject
            };

            if (task) {
                await api.put(`/tasks/${task._id}`, taskData);
            } else {
                await api.post('/tasks', taskData);
            }

            onSuccess();
            onClose();

        } catch (err) {
            setError(err.response?.data?.message || 'Task creation failed');
        } finally {
            setSaving(false);
        }
    }

    return(
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

            <div className="relative bg-slate-900 rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">

                <h2 className="text-xl font-semibold text-white mb-5">
                    {task ? 'Edit Task' : 'Create Task'}
                </h2>

                <button
                    type="button"
                    onClick={onClose}
                    disabled={saving}
                    className="absolute top-4 right-4 text-slate-400 hover:text-white text-2xl"
                >
                    &times;
                </button>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block text-sm text-slate-300 mb-2">
                            Task Title
                        </label>

                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter task title"
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-slate-300 mb-2">
                            Description
                        </label>

                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Enter task description"
                            rows="3"
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white"
                        />
                    </div>


                    <div>
                        <label className="block text-sm text-slate-300 mb-2">
                            Project
                        </label>

                        {projectId ? (
                            <input
                                type="text"
                                value={projects.find(p => p._id === projectId)?.name || 'Current Project'}
                                disabled
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-slate-400"
                            />
                        ) : (
                            <select
                                value={selectedProject}
                                onChange={(e) => setSelectedProject(e.target.value)}
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white"
                            >
                                <option value="">Select a project</option>

                                {projects.map((project) => (
                                    <option key={project._id} value={project._id}>
                                        {project.name}
                                    </option>
                                ))}
                            </select>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm text-slate-300 mb-2">
                            Status
                        </label>

                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white"
                        >
                            <option value="todo">To Do</option>
                            <option value="in-progress">In Progress</option>
                            <option value="done">Done</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm text-slate-300 mb-2">
                            Priority
                        </label>

                        <select
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white"
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm text-slate-300 mb-2">
                            Due Date
                        </label>

                        <input
                            type="date"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white"
                        />
                    </div>

                    {error && (
                        <div className="px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                            {error}
                        </div>
                    )}

                    <div className="flex justify-end gap-3 pt-4">

                        <button
                            type="button"
                            onClick={onClose}
                            disabled={saving}
                            className="px-4 py-2 rounded-lg bg-slate-700 text-white"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={saving}
                            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50"
                        >
                            {saving
                                ? (task ? 'Saving...' : 'Creating...')
                                : (task ? 'Save Changes' : 'Create Task')
                            }
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default CreateTask;   
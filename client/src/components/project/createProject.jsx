import { useState, useEffect } from "react";
import api from '../../api/axio.js';

function CreateProject({ onClose, onProjectCreated, project }){
    const [name, setName] = useState(project?.name || '');
    const [description, setDescription] = useState(project?.description || '');
    const [color, setColor] = useState(project?.color || '#3B82F6');
    const [error,setError] = useState('');

    useEffect(() => {
        setName(project?.name || '');
        setDescription(project?.description || '');
        setColor(project?.color || '#3B82F6');
    }, [project]);

    async function handleSubmit(e){
        e.preventDefault();

        if (!name.trim()) {
            setError('Project name is required');
            return;
        }

        setError('');

        try {
            if (project) {
                await api.put(`/projects/${project._id}`, {
                    name: name.trim(),
                    description: description.trim(),
                    color
                });
            } else {
                await api.post('/projects', {
                    name: name.trim(),
                    description: description.trim(),
                    color
                });
            }

            await onProjectCreated();
            onClose();

        } catch (err) {
            setError(err.response?.data?.message || "Project creation failed");
        }
    }

    return(
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

            <div className="bg-slate-900 w-full max-w-md rounded-xl p-6 border border-slate-700">

                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-white">
                        {!project ? ("Create New Project") : ("Edit Existing Project")}
                    </h2>

                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white text-xl"
                    >
                        &times;
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block text-sm text-slate-300 mb-2">
                            Project Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter project name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-slate-300 mb-2">
                            Description
                        </label>

                        <textarea
                            placeholder="Enter project description"
                            rows="3"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500 resize-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-slate-300 mb-2">
                            Project Color
                        </label>

                        <input
                            type="color"
                            value={color}
                            onChange={(e) => setColor(e.target.value)}
                            className="w-14 h-10 bg-slate-800 border border-slate-700 rounded cursor-pointer"
                        />
                    </div>

                    {error && (
                        <p className="text-sm text-red-400">{error}</p>
                    )}
                    <div className="flex justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-lg bg-slate-700 text-white hover:bg-slate-600"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                        >
                            {!project ? ("Create Project") : ("Edit Project")}
                        </button>
                    </div>

                </form>

            </div>

        </div>
    );
}

export default CreateProject;   
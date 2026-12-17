import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../api/axio.js';
import ProjectHeader from '../components/project/projectHeader.jsx';
import ProjectTaskCard from '../components/project/ProjectTaskCard.jsx';
import CreateTask from '../components/project/CreateTask.jsx';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';


function ProjectDetails(){
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [tasksLoading, setTasksLoading] = useState(true);
    const [tasks, setTasks] = useState([]);
    const [projectError, setProjectError] = useState('');
    const [taskError, setTaskError] = useState('');
    const [showTaskForm, setShowTaskForm] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);

    const navigate = useNavigate();

    const { id } = useParams();

    async function getProject(){
        setLoading(true);
        setProject(null);
        setProjectError('');

        try {
            const response = await api.get(`/projects/${id}`);
            setProject(response.data.project);
        } catch (err) {
            setProjectError(err.response?.data?.message || 'Project loading failed');
        } finally {
            setLoading(false);
        }
    }

    async function getTasks(){
        setTaskError('');
        setTasksLoading(true);

        try {
            const response = await api.get(`/tasks?projectId=${id}`);
            setTasks(response.data.tasks);
        } catch (err) {
            setTaskError(err.response?.data?.message || 'Tasks loading failed');
        }
        finally {
            setTasksLoading(false);
        }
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
            setTaskError(err.response?.data?.message || 'Task deletion failed');
        }
    }

    function handleEditTask(task){
        setSelectedTask(task);
        setShowTaskForm(true);
    }

    async function handleToggleComplete(task){
        const newStatus = task.status === 'done' ? 'todo' : 'done';

        try {
            await api.patch(`/tasks/${task._id}`, {
                status: newStatus
            });

            await getTasks();
        } catch (err) {
            setTaskError(
                err.response?.data?.message || 'Status update failed'
            );
        }
    }

    useEffect(() => {
        getProject();
        getTasks();
    }, [id]);

    if (loading) {
        return <p>Loading project...</p>;
    }

    if (projectError) {
        return <p className="text-red-400">{projectError}</p>;
    }

    if (!project) {
        return <p>Project not found</p>;
    }

    return (
        <div className="space-y-8">
            <button
                onClick={() => navigate('/projects')}
                className="flex items-center gap-2 text-slate-400 hover:text-white"
            >
                <ArrowLeft size={18} />
                Back to Projects
            </button>

            <ProjectHeader
                project={project}
                tasks={tasks}
            />

            <div className="space-y-5">

                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-white">
                            Project Tasks
                        </h2>

                        <p className="text-sm text-slate-400 mt-1">
                            Manage tasks for this project.
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setSelectedTask(null);
                            setShowTaskForm(true);
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                    >
                        + Create Task
                    </button>
                </div>

                {/* /* {tasksLoading ? (
                    <p className="text-slate-400">Loading tasks...</p>
                ) : taskError ? (
                    <p className="text-red-400">{taskError}</p>
                ) : tasks.length === 0 ? (
                    <p className="text-slate-400">
                        No tasks created for this project yet.
                    </p>
                ) : (
                    tasks.map((task) => (
                        <ProjectTaskCard
                            key={task._id}
                            task={task}
                            onDelete={handleDeleteTask}
                            onEdit={handleEditTask}
                            onToggleComplete={handleToggleComplete}
                        />
                    ))
                )} */ }

                {taskError && (
                    <p className="text-red-400">{taskError}</p>
                )}

                {tasksLoading && tasks.length === 0 ? (
                    <p className="text-slate-400">Loading tasks...</p>
                ) : tasks.length === 0 ? (
                    <p className="text-slate-400">
                        No tasks created for this project yet.
                    </p>
                ) : (
                    tasks.map((task) => (
                        <ProjectTaskCard
                            key={task._id}
                            task={task}
                            onDelete={handleDeleteTask}
                            onEdit={handleEditTask}
                            onToggleComplete={handleToggleComplete}
                        />
                    ))
                )}
            </div>

            {showTaskForm && (
                <CreateTask
                    projectId={id}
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

export default ProjectDetails;      
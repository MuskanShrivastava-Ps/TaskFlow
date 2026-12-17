import { useEffect, useState } from 'react';
import api from '../api/axio.js'
import ProjectCard from '../components/project/projectCard.jsx';
import CreateProject from '../components/project/createProject.jsx';
import { useNavigate } from 'react-router-dom';

function Projects(){

    const[projects,setProjects] = useState([]);
    const[error,setError] = useState('');
    const[loading,setLoading] = useState(true);
    const[search,setSearch] = useState('');
    const[tasks,setTasks] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);
    const navigate = useNavigate();

    async function getProjects() {
        try {
            const [project, task] = await Promise.all([
                api.get('/projects'),
                api.get('/tasks')
            ]);

            setProjects(project.data.projects);
            setTasks(task.data.tasks);
        } catch (err) {
            setError(err.response?.data?.message || "Projects loading failed");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getProjects();
    }, []);

    if (loading) {
        return <p className="text-white">Loading projects...</p>;
    }

    if (error) {
        return <p className="text-red-500">{error}</p>;
    }

    const filteredProjects = projects.filter((project) =>
        project.name.toLowerCase().includes(search.toLowerCase())
    );


    async function handleDeleteProject(projectId){
        const confirmDelete = window.confirm(
            "Are you sure? Deleting this project will also delete all its tasks."
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await api.delete(`/projects/${projectId}`);
            await getProjects();
        } catch (err) {
            setError(err.response?.data?.message || "Project deletion failed");
        }
    }

    return (
        <div className="space-y-6">

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">
                        Projects
                    </h1>

                    <p className="text-slate-400 mt-1">
                        Manage your projects and track their progress.
                    </p>
                </div>

                <button onClick={() => { setSelectedProject(null) , setShowForm(true)}} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium">
                    + Create Project
                </button>
                {showForm && (
                    <CreateProject
                        onClose={() => setShowForm(false)}
                        onProjectCreated={getProjects}
                        project={selectedProject}
                    />
                )}
            </div>

            <div>
                <input
                    type="text"
                    placeholder="Search projects..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredProjects.length === 0 ? (
                    <p className="text-slate-400">
                        {search ? "No matching projects found" : "No projects created"}
                    </p>
                ) : (
                    filteredProjects.map((project) => (
                        <ProjectCard
                            key={project._id}
                            tasks={tasks}
                            project={project}
                            onEdit={() => {
                                setSelectedProject(project);
                                setShowForm(true);
                            }}
                            onDelete={() => handleDeleteProject(project._id)}
                            onView={() => navigate(`/projects/${project._id}`)}
                        />
                    ))
                )}
            </div>

        </div>
    );

}

export default Projects;   
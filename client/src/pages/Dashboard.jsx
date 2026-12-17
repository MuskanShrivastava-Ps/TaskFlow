import StatsCards from '../components/dashboard/StatsCards.jsx';
import TodaysTasks from '../components/dashboard/TodaysTasks.jsx';
import WeeklyTasks from '../components/dashboard/WeeklyTasks.jsx';
import ProjectProgress from '../components/dashboard/ProjectProgress.jsx';
import DashBoardHeader from '../components/dashboard/DashBoardHeader.jsx';
import RecentTasks from '../components/dashboard/RecentTasks.jsx';
import api from '../api/axio.js';
import { useState , useEffect} from 'react';


function Dashboard(){

    const [stats, setStats] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [projects, setProjects] = useState([]);

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        async function getDashboardData(){
            try {
                const [stats, tasks, projects] = await Promise.all(
                    [api.get('/dashboard'),
                        api.get('/tasks'),
                        api.get('/projects')
                    ]
                )

                setStats(stats.data);
                setTasks(tasks.data.tasks);
                setProjects(projects.data.projects);
            }
            catch (err) {
                setError(err.response?.data?.message || "Loading failed of dashboard");
            }
            finally {
                setLoading(false);
            }
        }

        getDashboardData();
    },[]);

    const now = new Date();

    const startOfToday = new Date(now);
    startOfToday.setHours(0, 0, 0, 0);

    const startOfTomorrow = new Date(startOfToday);
    startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);

    const todayTasks = tasks.filter((task) => {
        if (!task.dueDate || task.status === 'done') {
            return false;
        }
        const dueDate = new Date(task.dueDate);

        return (
            task.status !== 'done' &&
            task.dueDate &&
            dueDate >= startOfToday &&
            dueDate < startOfTomorrow
        );
    });

    const day = startOfToday.getDay();

    const daysUntilNextMonday = (8 - day) % 7 || 7;

    const startOfNextWeek = new Date(startOfToday);
    startOfNextWeek.setDate(
        startOfNextWeek.getDate() + daysUntilNextMonday
    );

    const weeklyTasks = tasks.filter((task) => {
        if (!task.dueDate || task.status === 'done') {
            return false;
        }

        const dueDate = new Date(task.dueDate);

        return (
            task.status !== 'done' &&
            task.dueDate &&
            dueDate >= startOfToday &&
            dueDate < startOfNextWeek
        );
    });

    console.log(tasks.map((task) => ({
        title: task.title,
        updatedAt: task.updatedAt
    })));

    const updatedTasks = [...tasks]
    .sort((a,b)=> new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0,5);

    if (loading) {
        return <p className="text-white">Loading dashboard...</p>;
    }

    if (error) {
        return <p className="text-red-500">{error}</p>;
    }

    return (
        <div className="space-y-6">
            
            <DashBoardHeader />

            <StatsCards stats={stats} />

            <div className="grid grid-cols-2 gap-5">
                <TodaysTasks tasks={todayTasks.slice(0,5)} />   
                <WeeklyTasks tasks={weeklyTasks.slice(0,5)} />
            </div>
            <ProjectProgress projects={projects} tasks={tasks} />
            <RecentTasks updatedTasks={updatedTasks} projects={projects} />
        </div>
    );
}

export default Dashboard;   
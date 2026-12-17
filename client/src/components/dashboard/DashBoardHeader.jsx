import { useAuth } from '../../context/auth.jsx'


function DashBoardHeader(){
    const {user} = useAuth();
    return(
        <div className="mb-8">
            <h1 className="text-3xl font-bold text-white">
                Welcome back, {user?.username}!
            </h1>

            <p className="text-slate-400 mt-2">
                Here's an overview of your tasks and projects.
            </p>
        </div>
    )
}

export default DashBoardHeader;

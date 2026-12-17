import {useAuth} from '../context/auth.jsx'
import { Navigate, Outlet} from 'react-router-dom';

const ProtectedRoute = ()=>{
    const {user,loading} = useAuth();

    if(loading){
        return <div>Loading....</div>
    }

    if(!user){
        return <Navigate to="/" replace/>
    }

    return  <Outlet/>
}

export default ProtectedRoute;  
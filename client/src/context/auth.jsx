import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axio";

const AuthContext = createContext(null);

export function AuthProvider({children}){
    const [user,setUser] = useState(null);
    const [loading,setLoading] = useState(true);

    function logout(){
        localStorage.removeItem('token');
        setUser(null);
    }

    useEffect(()=>{
        async function checkAuth(){
            const token = localStorage.getItem('token');
            if(!token){
                setLoading(false);
                return;
            }

            try{
                const res = await api.get('/auth/getme');
                setUser(res.data.user);
            }
            catch(err){
                localStorage.removeItem('token');
            }
            finally{
                setLoading(false);
            }
        }
        checkAuth()
    },[])

    console.log(user, loading);

    return(
        <AuthContext.Provider value={{ user, loading, setUser, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth(){
    const user = useContext(AuthContext);
    return user;
}


import { useState } from "react";
import api from '../api/axio.js';
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/auth.jsx";
import { Eye, EyeOff } from 'lucide-react';
import Logo from "../components/logo.jsx";

function Login(){
    const navigate = useNavigate();
    const [email,setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const { setUser } = useAuth();
    const [error,setError] = useState('');
    const [loading,setLoading] = useState(false);

    const submitHandler = async (e)=>{
        e.preventDefault();
        setError('');
        setLoading(true);

        try{
            const response = await api.post('/auth/login',{email,password});
            const token = response?.data?.token;

            if(!token){
                setError("Login Failed, try again");
                return;
            }

            localStorage.setItem('token',token);
            setUser(response.data.user);
            navigate('/dashboard');
        }
        catch(err){
            setError(err.response?.data?.message || "Login failed. Please try again.");
        }
        finally{
            setLoading(false);
        }
    }

return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-slate-950">

            <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-white flex flex-col justify-center p-8 md:p-12 lg:p-16">

            <Logo/>

                <div className="mt-12">
                    <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                        Plan Better.
                        <br />
                        Work Smarter.
                    </h2>

                    <p className="mt-6 text-slate-300 text-lg max-w-md leading-relaxed">
                        Manage your projects, organize your tasks,
                        and stay on top of your goals — all in one place.
                    </p>
                </div>

            </div>

            <div className="flex items-center justify-center p-6 md:p-12">

                <form onSubmit={submitHandler} className="w-full max-w-md">

                    <h1 className="text-3xl font-bold text-white mb-2">
                        Welcome Back!
                    </h1>

                    <p className="text-slate-400 mb-8">
                        Login to continue to your TaskFlow account.
                    </p>

                    {error && <p className="text-red-400 mb-4">{error}</p>}

                    <input
                        type="email"
                        disabled={loading}
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-3 mb-4 rounded-lg bg-slate-900 border border-slate-700 text-white outline-none focus:border-blue-500"
                    />


                <div className="relative mb-6">

                    <input
                        type={showPassword ? "text" : "password"}
                        disabled={loading}
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-3 pr-12 rounded-lg bg-slate-900 border border-slate-700 text-white outline-none focus:border-blue-500"
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                    >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>

                </div>


                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg transition-colors disabled:opacity-50"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Login;  
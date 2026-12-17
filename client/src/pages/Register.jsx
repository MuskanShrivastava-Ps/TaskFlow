import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import api from '../api/axio.js';
import Logo from '../components/logo.jsx';

function Register() {
    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await api.post('/auth/register', { username, email, password });
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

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

                <form onSubmit={handleSubmit} className="w-full max-w-md">

                    <h1 className="text-3xl font-bold text-white mb-2">
                        Create Your Account
                    </h1>

                    <p className="text-slate-400 mb-8">
                        Join TaskFlow and start organizing your work.
                    </p>

                    {error && (
                        <p className="text-red-400 mb-4">{error}</p>
                    )}

                    <input
                        type="text"
                        autoComplete="username"
                        disabled={loading}
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full p-3 mb-4 rounded-lg bg-slate-900 border border-slate-700 text-white outline-none focus:border-blue-500"
                    />

                    <input
                        type="email"
                        autoComplete="email"
                        disabled={loading}
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-3 mb-4 rounded-lg bg-slate-900 border border-slate-700 text-white outline-none focus:border-blue-500"
                    />

                    <div className="relative mb-6">

                        <input
                            type={showPassword ? "text" : "password"}
                            autoComplete="new-password"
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
                        {loading ? "Registering..." : "Create Account"}
                    </button>

                    <p className="text-slate-400 text-center mt-6">
                        Already have an account?{" "}
                        <button
                            type="button"
                            onClick={() => navigate('/login')}
                            className="text-blue-400 hover:text-blue-300 font-semibold"
                        >
                            Login
                        </button>
                    </p>

                </form>

            </div>

        </div>
    );
}

export default Register;   
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/auth.jsx';


function LogoutSettings() {
    const { logout } = useAuth();
    const navigate = useNavigate();


    const handleLogout = () => {
        const confirmLogout = window.confirm(
            'Are you sure you want to logout?'
        );

        if (!confirmLogout) return;

        logout();
        navigate('/');
    };


    return (
        <div>
            <h2 className="text-xl font-semibold text-white mb-2">
                Logout
            </h2>

            <p className="text-slate-400 text-sm mb-6">
                Sign out of your TaskFlow account.
            </p>

            <div className="bg-slate-800 rounded-lg p-5 max-w-lg">
                <p className="text-white mb-4">
                    Are you sure you want to logout from your account?
                </p>

                <button
                    type="button"
                    onClick={handleLogout}
                    className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg"
                >
                    Logout
                </button>
            </div>
        </div>
    );
}

export default LogoutSettings;


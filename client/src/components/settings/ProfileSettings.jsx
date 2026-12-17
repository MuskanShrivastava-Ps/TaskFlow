
import { useEffect, useState } from 'react';
import api from '../../api/axio.js';
import { useAuth } from '../../context/auth.jsx';

function ProfileSettings() {

    const { user, setUser } = useAuth();

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        if (user) {
            setUsername(user.username || '');
            setEmail(user.email || '');
        }
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError('');
            setSuccess('');

            const response = await api.put('/auth/profile', {
                username,
                email
            });

            setUser(response.data.user);
            setSuccess('Profile updated successfully');

        } catch (err) {
            setError(
                err.response?.data?.message || 'Failed to update profile'
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div>

            <h2 className="text-xl font-semibold text-white mb-2">
                Profile Settings
            </h2>

            <p className="text-slate-400 text-sm mb-6">
                Update your personal account information.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5 max-w-lg">

                <div>
                    <label className="block text-slate-300 mb-2">
                        Username
                    </label>

                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none focus:border-blue-500"
                        required
                    />
                </div>

                <div>
                    <label className="block text-slate-300 mb-2">
                        Email Address
                    </label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none focus:border-blue-500"
                        required
                    />
                </div>

                {error && (
                    <p className="text-red-400 text-sm">{error}</p>
                )}

                {success && (
                    <p className="text-green-400 text-sm">{success}</p>
                )}

                <button
                    type="submit"
                    disabled={saving}
                    className="px-5 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                    {saving ? 'Saving...' : 'Save Changes'}
                </button>

            </form>

        </div>
    );
}

export default ProfileSettings;

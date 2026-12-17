import { useState } from 'react';
import api from '../../api/axio.js';
import { Eye, EyeOff } from 'lucide-react';

function ChangePassword(){
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');

        if (newPassword.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        if (newPassword !== confirmPassword) {
            setError('New passwords do not match');
            return;
        }

        try {
            setSaving(true);

            await api.put('/auth/change-password', {
                currentPassword,
                newPassword
            });

            setSuccess('Password changed successfully');

            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');

        } catch (err) {
            setError(
                err.response?.data?.message || 'Failed to change password'
            );
        } finally {
            setSaving(false);
        }
    }

    return(
        <div>
            <h2 className="text-xl font-semibold text-white mb-2">
                Change Password
            </h2>

            <p className="text-slate-400 text-sm mb-6">
                Update your account password.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5 max-w-lg">

                <div className="relative">
                    <input
                        type={showCurrentPassword ? 'text' : 'password'}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 pr-12 text-white"
                        required
                    />

                    <button
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                        {showCurrentPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                </div>

                <div className="relative">
                    <input
                        type={showNewPassword ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 pr-12 text-white"
                        required
                    />

                    <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                        {showNewPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                </div>

                <div className="relative">
                    <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 pr-12 text-white"
                        required
                    />

                    <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                        {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                </div>

                {error && <p className="text-red-400 text-sm">{error}</p>}
                {success && <p className="text-green-400 text-sm">{success}</p>}

                <button
                    type="submit"
                    disabled={saving}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg disabled:opacity-50"
                >
                    {saving ? 'Updating...' : 'Change Password'}
                </button>

            </form>
        </div>
    );
}

export default ChangePassword;   
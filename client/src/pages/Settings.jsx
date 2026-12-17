import { useState } from 'react';
import SettingsSidebar from '../components/settings/SettingsSidebar.jsx';
import ProfileSettings from '../components/settings/ProfileSettings.jsx';
import ChangePassword from '../components/settings/ChangePasword.jsx';
import LogoutSettings from '../components/settings/Logout.jsx';

function Settings() {

    const [activeTab, setActiveTab] = useState('profile');

    return (
        <div className="p-6">

            <h1 className="text-2xl font-bold text-white mb-2">
                Settings
            </h1>

            <p className="text-slate-400 mb-6">
                Manage your account and application preferences.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6">

                <SettingsSidebar
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                />

                <div className="bg-slate-900 rounded-xl p-6 min-h-[400px]">

                    {activeTab === 'profile' && <ProfileSettings />}

                    {activeTab === 'password' && <ChangePassword /> }

                    {activeTab === 'logout' && <LogoutSettings/>}

                </div>

            </div>

        </div>
    );
}

export default Settings;   


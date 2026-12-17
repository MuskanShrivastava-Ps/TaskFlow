
import { UserRound, Lock, LogOut } from 'lucide-react';

function SettingsSidebar({ activeTab, setActiveTab }) {

    const options = [
        { id: 'profile', label: 'Profile', icon: UserRound },
        { id: 'password', label: 'Change Password', icon: Lock },
        { id: 'logout', label: 'Logout', icon: LogOut }
    ];

    return (
        <div className="bg-slate-900 rounded-xl p-3 space-y-2">

            {options.map(option => {
                const Icon = option.icon;

                return (
                    <button
                        key={option.id}
                        onClick={() => setActiveTab(option.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${activeTab === option.id
                                ? 'bg-blue-600 text-white'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        <Icon size={19} />
                        <span>{option.label}</span>
                    </button>
                );
            })}

        </div>
    );
}

export default SettingsSidebar;



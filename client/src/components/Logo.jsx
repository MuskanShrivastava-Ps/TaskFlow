import { Layers } from 'lucide-react';

function Logo() {
    return (
        <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-xl">
                <Layers size={24} className="text-white" />
            </div>

            <span className="text-2xl font-bold text-white">
                TaskFlow
            </span>
        </div>
    );
}

export default Logo;   

import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { UserRole, View } from '../types';
import type { MainViewProps } from '../types';
import SongLibrary from './SongLibrary';
import PlaylistsView from './PlaylistsView';
import AdminDashboard from './AdminDashboard';

const MainView: React.FC<MainViewProps> = ({ musicPlayer }) => {
    const { currentUser } = useAppContext();
    const [currentView, setCurrentView] = useState<View>(View.LIBRARY);

    const renderView = () => {
        switch (currentView) {
            case View.PLAYLISTS:
                return <PlaylistsView musicPlayer={musicPlayer}/>;
            case View.ADMIN:
                return currentUser?.role === UserRole.ADMIN ? <AdminDashboard /> : <p>Access Denied</p>;
            case View.LIBRARY:
            default:
                return <SongLibrary musicPlayer={musicPlayer}/>;
        }
    };
    
    const getNavClass = (view: View) => {
        return `px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            currentView === view 
            ? 'bg-orange-500 text-white' 
            : 'text-gray-600 hover:bg-orange-100 hover:text-orange-700'
        }`;
    }

    return (
        <div className="space-y-6 pb-24">
            <nav className="flex space-x-4 border-b border-gray-200 pb-4">
                <button onClick={() => setCurrentView(View.LIBRARY)} className={getNavClass(View.LIBRARY)}>
                    Library
                </button>
                <button onClick={() => setCurrentView(View.PLAYLISTS)} className={getNavClass(View.PLAYLISTS)}>
                    Playlists
                </button>
                {currentUser?.role === UserRole.ADMIN && (
                    <button onClick={() => setCurrentView(View.ADMIN)} className={getNavClass(View.ADMIN)}>
                        Admin Dashboard
                    </button>
                )}
            </nav>
            <div>{renderView()}</div>
        </div>
    );
};

export default MainView;

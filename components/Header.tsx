
import React from 'react';
import { useAppContext } from '../context/AppContext';

const Header: React.FC = () => {
    const { currentUser, logout, branding } = useAppContext();

    return (
        <header className="bg-white shadow-md">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center space-x-4">
                        <img className="h-12 w-12 rounded-full" src={branding.logoUrl} alt="Logo" />
                        <h1 className="text-4xl font-yeseva text-gray-800">LA'SHIR</h1>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="text-gray-600">Welcome, {currentUser?.username}</span>
                        <button
                            onClick={logout}
                            className="px-4 py-2 text-sm font-medium text-orange-600 bg-orange-100 border border-transparent rounded-md hover:bg-orange-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;

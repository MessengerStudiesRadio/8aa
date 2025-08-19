
import React from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import LoginPage from './components/LoginPage';
import Header from './components/Header';
import Footer from './components/Footer';
import Player from './components/Player';
import MainView from './components/MainView';
import { useMusicPlayer } from './hooks/useMusicPlayer';

const AppContent: React.FC = () => {
    const { currentUser, songs } = useAppContext();
    const musicPlayer = useMusicPlayer(songs);

    if (!currentUser) {
        return <LoginPage />;
    }

    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header />
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <MainView musicPlayer={musicPlayer} />
            </main>
            <Player musicPlayer={musicPlayer} />
            <Footer />
        </div>
    );
};

const App: React.FC = () => {
    return (
        <AppProvider>
            <AppContent />
        </AppProvider>
    );
};

export default App;

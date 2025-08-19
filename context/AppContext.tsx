
import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { AppContextType, BrandingOptions, Playlist, Song, User } from '../types';
import { UserRole } from '../types';
import { MOCK_USERS, MOCK_SONGS } from '../constants';

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [branding, setBranding] = useState<BrandingOptions>({
        logoUrl: 'https://picsum.photos/seed/logo/100/100',
        primaryColor: 'orange-500',
    });
    const [songs, setSongs] = useState<Song[]>(MOCK_SONGS);
    const [playlists, setPlaylists] = useState<Playlist[]>([]);

    const login = (username: string): boolean => {
        // This is a mock authentication. In a real app, you'd call an API.
        const user = MOCK_USERS.find(u => u.username.toLowerCase() === username.toLowerCase());
        if (user) {
            setCurrentUser(user);
            // Load user's playlists (mock)
            const userPlaylists = [
                { id: 'pl1', name: 'My Favorites', userId: user.id, songIds: ['s1', 's3'] },
            ];
            setPlaylists(userPlaylists);
            return true;
        }
        return false;
    };

    const logout = () => {
        setCurrentUser(null);
        setPlaylists([]);
    };

    const updateBranding = (newBranding: Partial<BrandingOptions>) => {
        setBranding(prev => ({ ...prev, ...newBranding }));
    };
    
    const addSong = (song: Omit<Song, 'id'>) => {
        const newSong: Song = {
            id: `s${Date.now()}`,
            ...song,
        };
        setSongs(prev => [...prev, newSong]);
    };

    const createPlaylist = (name: string) => {
        if (!currentUser) return;
        const newPlaylist: Playlist = {
            id: `pl${Date.now()}`,
            name,
            userId: currentUser.id,
            songIds: [],
        };
        setPlaylists(prev => [...prev, newPlaylist]);
    };

    const addSongToPlaylist = (playlistId: string, songId: string) => {
        setPlaylists(prev => prev.map(pl => {
            if (pl.id === playlistId && !pl.songIds.includes(songId)) {
                return { ...pl, songIds: [...pl.songIds, songId] };
            }
            return pl;
        }));
    };
    
    const removeSongFromPlaylist = (playlistId: string, songId: string) => {
        setPlaylists(prev => prev.map(pl => {
            if (pl.id === playlistId) {
                return { ...pl, songIds: pl.songIds.filter(id => id !== songId) };
            }
            return pl;
        }));
    };

    const value: AppContextType = {
        currentUser,
        branding,
        songs,
        playlists,
        login,
        logout,
        updateBranding,
        addSong,
        createPlaylist,
        addSongToPlaylist,
        removeSongFromPlaylist
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = (): AppContextType => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};

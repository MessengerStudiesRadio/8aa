
import type React from 'react';
import type { UseMusicPlayerReturn } from './hooks/useMusicPlayer';

export enum UserRole {
    ADMIN = 'admin',
    USER = 'user'
}

export interface User {
    id: number;
    username: string;
    role: UserRole;
}

export interface Song {
    id: string;
    title: string;
    artist: string;
    url: string;
    coverArt: string;
}

export interface Playlist {
    id: string;
    name: string;
    songIds: string[];
    userId: number;
}

export interface BrandingOptions {
    logoUrl: string;
    primaryColor: string;
}

export interface AppContextType {
    currentUser: User | null;
    branding: BrandingOptions;
    songs: Song[];
    playlists: Playlist[];
    login: (username: string, password?: string) => boolean;
    logout: () => void;
    updateBranding: (newBranding: Partial<BrandingOptions>) => void;
    addSong: (song: Omit<Song, 'id'>) => void;
    createPlaylist: (name: string) => void;
    addSongToPlaylist: (playlistId: string, songId: string) => void;
    removeSongFromPlaylist: (playlistId: string, songId: string) => void;
}

export enum View {
    LIBRARY,
    PLAYLISTS,
    ADMIN
}

export interface MainViewProps {
    musicPlayer: UseMusicPlayerReturn;
}

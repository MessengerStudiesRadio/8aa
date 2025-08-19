
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import type { MainViewProps } from '../types';
import { PlayIcon, PlusIcon } from './IconComponents';

const SongLibrary: React.FC<MainViewProps> = ({ musicPlayer }) => {
    const { songs, playlists, addSongToPlaylist } = useAppContext();
    const [openPlaylistMenu, setOpenPlaylistMenu] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredSongs = songs.filter(song => 
        song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        song.artist.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    const handleAddClick = (songId: string, playlistId: string) => {
        addSongToPlaylist(playlistId, songId);
        setOpenPlaylistMenu(null);
    }

    return (
        <div className="space-y-4">
             <h2 className="text-3xl font-bold text-gray-800">Song Library</h2>
            <input 
                type="text"
                placeholder="Search songs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {filteredSongs.map(song => (
                    <div key={song.id} className="group relative bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                        <img src={song.coverArt} alt={song.title} className="w-full h-48 object-cover"/>
                        <div className="p-4">
                            <h3 className="font-semibold text-gray-800 truncate">{song.title}</h3>
                            <p className="text-sm text-gray-500 truncate">{song.artist}</p>
                        </div>
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                             <button onClick={() => musicPlayer.playSong(song, songs)} className="w-12 h-12 flex items-center justify-center rounded-full bg-orange-500 text-white hover:bg-orange-600 transition-colors">
                                <PlayIcon className="w-6 h-6" />
                            </button>
                            <div className="relative">
                                <button 
                                    onClick={() => setOpenPlaylistMenu(openPlaylistMenu === song.id ? null : song.id)}
                                    className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-700 text-white hover:bg-gray-600 transition-colors"
                                >
                                    <PlusIcon className="w-6 h-6" />
                                </button>
                                {openPlaylistMenu === song.id && (
                                    <div className="absolute bottom-14 right-0 w-48 bg-white rounded-md shadow-lg py-1 z-10">
                                        <p className="px-3 py-1 text-xs font-semibold text-gray-500">Add to playlist</p>
                                        {playlists.length > 0 ? playlists.map(pl => (
                                             <a key={pl.id} href="#" onClick={(e) => { e.preventDefault(); handleAddClick(song.id, pl.id); }} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                                {pl.name}
                                            </a>
                                        )) : <p className="px-4 py-2 text-sm text-gray-500">No playlists yet.</p>}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SongLibrary;

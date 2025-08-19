
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import type { MainViewProps } from '../types';
import { PlayIcon, MinusIcon } from './IconComponents';

const PlaylistsView: React.FC<MainViewProps> = ({ musicPlayer }) => {
    const { songs, playlists, createPlaylist, removeSongFromPlaylist } = useAppContext();
    const [newPlaylistName, setNewPlaylistName] = useState('');

    const handleCreatePlaylist = (e: React.FormEvent) => {
        e.preventDefault();
        if (newPlaylistName.trim()) {
            createPlaylist(newPlaylistName.trim());
            setNewPlaylistName('');
        }
    };
    
    const getSongsInPlaylist = (songIds: string[]) => {
        return songIds.map(id => songs.find(s => s.id === id)).filter((s): s is NonNullable<typeof s> => s !== undefined);
    };

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">My Playlists</h2>
            
            <form onSubmit={handleCreatePlaylist} className="flex items-center space-x-2 max-w-sm">
                <input
                    type="text"
                    value={newPlaylistName}
                    onChange={(e) => setNewPlaylistName(e.target.value)}
                    placeholder="New playlist name..."
                    className="flex-grow px-4 py-2 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500"
                />
                <button type="submit" className="px-4 py-2 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors">
                    Create
                </button>
            </form>

            <div className="space-y-8">
                {playlists.map(playlist => {
                    const playlistSongs = getSongsInPlaylist(playlist.songIds);
                    return (
                        <div key={playlist.id} className="bg-gray-50 p-6 rounded-lg shadow-sm">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-2xl font-semibold text-gray-700">{playlist.name}</h3>
                                {playlistSongs.length > 0 && (
                                     <button onClick={() => musicPlayer.playSong(playlistSongs[0], playlistSongs)} className="px-4 py-2 flex items-center space-x-2 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors text-sm">
                                        <PlayIcon className="w-4 h-4" />
                                        <span>Play All</span>
                                    </button>
                                )}
                            </div>
                            {playlistSongs.length > 0 ? (
                                <ul className="space-y-2">
                                    {playlistSongs.map((song, index) => (
                                        <li key={song.id} className="flex items-center justify-between p-2 rounded-md hover:bg-white group">
                                            <div className="flex items-center space-x-4">
                                                <span className="text-gray-500 w-6 text-right">{index + 1}.</span>
                                                <img src={song.coverArt} alt={song.title} className="w-10 h-10 rounded-md object-cover"/>
                                                <div>
                                                    <p className="font-medium text-gray-800">{song.title}</p>
                                                    <p className="text-sm text-gray-500">{song.artist}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-4">
                                                 <button onClick={() => removeSongFromPlaylist(playlist.id, song.id)} className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-opacity">
                                                    <MinusIcon className="w-5 h-5"/>
                                                </button>
                                                <button onClick={() => musicPlayer.playSong(song, playlistSongs)} className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-orange-500 hover:bg-orange-100 transition-colors opacity-0 group-hover:opacity-100">
                                                    <PlayIcon className="w-5 h-5"/>
                                                </button>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-gray-500">This playlist is empty. Add songs from the Library.</p>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default PlaylistsView;

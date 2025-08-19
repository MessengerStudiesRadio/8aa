
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import type { BrandingOptions } from '../types';

const AdminDashboard: React.FC = () => {
    const { addSong, branding, updateBranding } = useAppContext();
    const [songTitle, setSongTitle] = useState('');
    const [songArtist, setSongArtist] = useState('');
    const [songUrl, setSongUrl] = useState('');
    const [songCoverArt, setSongCoverArt] = useState('');
    const [localBranding, setLocalBranding] = useState<BrandingOptions>(branding);

    const handleAddSong = (e: React.FormEvent) => {
        e.preventDefault();
        // NOTE: This is a mock upload. In a real app, you would upload the MP3
        // file to a cloud storage service and get a URL.
        if (songTitle && songArtist && songUrl && songCoverArt) {
            addSong({ title: songTitle, artist: songArtist, url: songUrl, coverArt: songCoverArt });
            setSongTitle('');
            setSongArtist('');
            setSongUrl('');
            setSongCoverArt('');
        } else {
            alert('Please fill out all song fields.');
        }
    };

    const handleBrandingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLocalBranding(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleBrandingSave = (e: React.FormEvent) => {
        e.preventDefault();
        updateBranding(localBranding);
        alert('Branding updated!');
    };

    return (
        <div className="space-y-8 divide-y divide-gray-200">
            <div>
                <h2 className="text-3xl font-bold text-gray-800">Admin Dashboard</h2>
                <p className="text-gray-500 mt-1">Manage songs and application branding.</p>
            </div>
            
            {/* Add Song Section */}
            <div className="pt-8">
                <h3 className="text-2xl font-semibold text-gray-700">Add a New Song</h3>
                <form onSubmit={handleAddSong} className="mt-4 space-y-4 max-w-lg">
                    <div>
                        <label htmlFor="songTitle" className="block text-sm font-medium text-gray-700">Title</label>
                        <input type="text" id="songTitle" value={songTitle} onChange={e => setSongTitle(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"/>
                    </div>
                     <div>
                        <label htmlFor="songArtist" className="block text-sm font-medium text-gray-700">Artist</label>
                        <input type="text" id="songArtist" value={songArtist} onChange={e => setSongArtist(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"/>
                    </div>
                     <div>
                        <label htmlFor="songUrl" className="block text-sm font-medium text-gray-700">MP3 URL</label>
                        <input type="url" id="songUrl" value={songUrl} onChange={e => setSongUrl(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"/>
                    </div>
                     <div>
                        <label htmlFor="songCoverArt" className="block text-sm font-medium text-gray-700">Cover Art URL</label>
                        <input type="url" id="songCoverArt" value={songCoverArt} onChange={e => setSongCoverArt(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"/>
                    </div>
                    <button type="submit" className="px-4 py-2 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors">Add Song</button>
                </form>
            </div>
            
            {/* Branding Section */}
            <div className="pt-8">
                <h3 className="text-2xl font-semibold text-gray-700">Customize Branding</h3>
                 <form onSubmit={handleBrandingSave} className="mt-4 space-y-4 max-w-lg">
                    <div>
                        <label htmlFor="logoUrl" className="block text-sm font-medium text-gray-700">Logo URL</label>
                        <input type="url" id="logoUrl" name="logoUrl" value={localBranding.logoUrl} onChange={handleBrandingChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"/>
                    </div>
                     <button type="submit" className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors">Save Branding</button>
                </form>
            </div>

        </div>
    );
};

export default AdminDashboard;

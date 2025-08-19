
import React from 'react';
import type { UseMusicPlayerReturn } from '../hooks/useMusicPlayer';
import { PlayIcon, PauseIcon, NextIcon, PrevIcon, VolumeUpIcon, VolumeOffIcon } from './IconComponents';

interface PlayerProps {
    musicPlayer: UseMusicPlayerReturn;
}

const Player: React.FC<PlayerProps> = ({ musicPlayer }) => {
    const {
        isPlaying,
        duration,
        currentTime,
        currentSong,
        togglePlayPause,
        seek,
        playNext,
        playPrevious,
        volume,
        setVolume
    } = musicPlayer;

    const formatTime = (timeInSeconds: number) => {
        const minutes = Math.floor(timeInSeconds / 60);
        const seconds = Math.floor(timeInSeconds % 60);
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };

    if (!currentSong) {
        return (
             <div className="fixed bottom-0 left-0 right-0 h-24 bg-gray-100 border-t border-gray-200 flex items-center justify-center">
                <p className="text-gray-500">Select a song to play</p>
            </div>
        );
    }
    
    return (
        <div className="fixed bottom-0 left-0 right-0 h-24 bg-white border-t border-gray-200 shadow-lg z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
                {/* Song Info */}
                <div className="flex items-center space-x-4 w-1/4">
                    <img src={currentSong.coverArt} alt={currentSong.title} className="w-16 h-16 rounded-md object-cover" />
                    <div>
                        <p className="font-bold text-gray-800 truncate">{currentSong.title}</p>
                        <p className="text-sm text-gray-500 truncate">{currentSong.artist}</p>
                    </div>
                </div>

                {/* Player Controls */}
                <div className="flex flex-col items-center space-y-1 w-1/2">
                    <div className="flex items-center space-x-6">
                        <button onClick={playPrevious} className="text-gray-600 hover:text-black transition-colors">
                            <PrevIcon className="w-6 h-6" />
                        </button>
                        <button onClick={togglePlayPause} className="w-12 h-12 flex items-center justify-center rounded-full bg-orange-500 text-white hover:bg-orange-600 transition-colors shadow-md">
                            {isPlaying ? <PauseIcon className="w-8 h-8" /> : <PlayIcon className="w-8 h-8" />}
                        </button>
                        <button onClick={playNext} className="text-gray-600 hover:text-black transition-colors">
                            <NextIcon className="w-6 h-6" />
                        </button>
                    </div>
                    <div className="w-full flex items-center space-x-2">
                         <span className="text-xs text-gray-500 w-10 text-right">{formatTime(currentTime)}</span>
                         <input
                            type="range"
                            min="0"
                            max={duration || 0}
                            value={currentTime}
                            onChange={(e) => seek(Number(e.target.value))}
                            className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer range-sm accent-orange-500"
                        />
                         <span className="text-xs text-gray-500 w-10">{formatTime(duration)}</span>
                    </div>
                </div>

                {/* Volume Control */}
                <div className="flex items-center space-x-2 w-1/4 justify-end">
                    {volume > 0 ? <VolumeUpIcon className="w-6 h-6 text-gray-600" /> : <VolumeOffIcon className="w-6 h-6 text-gray-600"/>}
                    <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={volume}
                        onChange={(e) => setVolume(Number(e.target.value))}
                        className="w-24 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer range-sm accent-orange-500"
                    />
                </div>
            </div>
        </div>
    );
};

export default Player;

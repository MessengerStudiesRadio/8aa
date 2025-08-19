
import { useState, useEffect, useRef, useCallback } from 'react';
import type { Song } from '../types';

export interface UseMusicPlayerReturn {
    isPlaying: boolean;
    duration: number;
    currentTime: number;
    currentSong: Song | null;
    currentSongIndex: number;
    playSong: (song: Song, playlist?: Song[]) => void;
    togglePlayPause: () => void;
    seek: (time: number) => void;
    playNext: () => void;
    playPrevious: () => void;
    volume: number;
    setVolume: (volume: number) => void;
}

export const useMusicPlayer = (initialPlaylist: Song[]): UseMusicPlayerReturn => {
    const [playlist, setPlaylist] = useState<Song[]>(initialPlaylist);
    const [currentSongIndex, setCurrentSongIndex] = useState<number>(-1);
    const [isPlaying, setIsPlaying] = useState<boolean>(false);
    const [duration, setDuration] = useState<number>(0);
    const [currentTime, setCurrentTime] = useState<number>(0);
    const [volume, setVolumeState] = useState<number>(0.75);

    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        setPlaylist(initialPlaylist);
    }, [initialPlaylist]);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            audioRef.current = new Audio();
            audioRef.current.volume = volume;

            const audio = audioRef.current;

            const setAudioData = () => {
                setDuration(audio.duration);
                setCurrentTime(audio.currentTime);
            };

            const setAudioTime = () => setCurrentTime(audio.currentTime);
            const handleEnded = () => playNext();

            audio.addEventListener('loadeddata', setAudioData);
            audio.addEventListener('timeupdate', setAudioTime);
            audio.addEventListener('ended', handleEnded);

            return () => {
                audio.removeEventListener('loadeddata', setAudioData);
                audio.removeEventListener('timeupdate', setAudioTime);
                audio.removeEventListener('ended', handleEnded);
            };
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const playSong = useCallback((song: Song, newPlaylist?: Song[]) => {
        if (newPlaylist) {
            setPlaylist(newPlaylist);
            const songIndex = newPlaylist.findIndex(s => s.id === song.id);
            setCurrentSongIndex(songIndex >= 0 ? songIndex : 0);
        } else {
            const songIndex = playlist.findIndex(s => s.id === song.id);
             if (songIndex === -1) {
                setPlaylist(prev => [song, ...prev]);
                setCurrentSongIndex(0);
            } else {
                setCurrentSongIndex(songIndex);
            }
        }
    }, [playlist]);

    useEffect(() => {
        if (audioRef.current && currentSongIndex !== -1 && playlist[currentSongIndex]) {
            audioRef.current.src = playlist[currentSongIndex].url;
            audioRef.current.play().then(() => {
                setIsPlaying(true);
            }).catch(e => console.error("Error playing audio:", e));
        }
    }, [currentSongIndex, playlist]);


    const togglePlayPause = () => {
        if (isPlaying) {
            audioRef.current?.pause();
        } else {
            audioRef.current?.play().catch(e => console.error("Error resuming audio:", e));
        }
        setIsPlaying(!isPlaying);
    };
    
    const playNext = useCallback(() => {
        const newIndex = (currentSongIndex + 1) % playlist.length;
        if(playlist.length > 0) setCurrentSongIndex(newIndex);
    }, [currentSongIndex, playlist.length]);

    const playPrevious = () => {
        const newIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
        if(playlist.length > 0) setCurrentSongIndex(newIndex);
    };

    const seek = (time: number) => {
        if(audioRef.current) {
            audioRef.current.currentTime = time;
            setCurrentTime(time);
        }
    };

    const setVolume = (vol: number) => {
        if (audioRef.current) {
            audioRef.current.volume = vol;
            setVolumeState(vol);
        }
    };

    return {
        isPlaying,
        duration,
        currentTime,
        currentSong: currentSongIndex !== -1 ? playlist[currentSongIndex] : null,
        currentSongIndex,
        playSong,
        togglePlayPause,
        seek,
        playNext,
        playPrevious,
        volume,
        setVolume
    };
};

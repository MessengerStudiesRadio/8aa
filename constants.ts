
import type { User, Song } from './types';
import { UserRole } from './types';

export const MOCK_USERS: User[] = [
    { id: 1, username: 'admin', role: UserRole.ADMIN },
    { id: 2, username: 'user', role: UserRole.USER },
];

export const MOCK_SONGS: Song[] = [
    {
        id: 's1',
        title: 'Morning Dew',
        artist: 'Acoustic Breeze',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        coverArt: 'https://picsum.photos/seed/song1/200/200',
    },
    {
        id: 's2',
        title: 'Sunset Groove',
        artist: 'Electro Funk',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        coverArt: 'https://picsum.photos/seed/song2/200/200',
    },
    {
        id: 's3',
        title: 'Classical Dream',
        artist: 'Orchestra',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
        coverArt: 'https://picsum.photos/seed/song3/200/200',
    },
    {
        id: 's4',
        title: 'Jazzy Night',
        artist: 'The Cool Cats',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
        coverArt: 'https://picsum.photos/seed/song4/200/200',
    },
];

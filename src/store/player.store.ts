"use client";

import { create } from "zustand";

export interface Track {
    id: string;
    title: string;
    artist: string;
    src: string;
    coverArt: string;
}

export const DEMO_PLAYLIST: Track[] = [
    {
        id: "1",
        title: "Ambient Workflow",
        artist: "MK Vibes",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        coverArt: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&h=200&fit=crop",
    },
    {
        id: "2",
        title: "Deep Focus",
        artist: "MK Ambient",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        coverArt: "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=200&h=200&fit=crop",
    },
    {
        id: "3",
        title: "Neural Session",
        artist: "MK Ambient",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        coverArt: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=200&h=200&fit=crop",
    },
];

interface PlayerStore {
    currentTrack: Track | null;
    playlist: Track[];
    isPlaying: boolean;
    isMuted: boolean;
    volume: number;
    progress: number;
    currentTime: number;
    duration: number;
    shuffle: boolean;
    repeatMode: "none" | "one" | "all";
    isExpanded: boolean;
    howl: any | null;

    setTrack: (track: Track) => void;
    setPlaylist: (tracks: Track[]) => void;
    setIsPlaying: (playing: boolean) => void;
    setIsMuted: (muted: boolean) => void;
    setVolume: (vol: number) => void;
    setProgress: (progress: number) => void;
    setCurrentTime: (time: number) => void;
    setDuration: (duration: number) => void;
    toggleShuffle: () => void;
    toggleRepeat: () => void;
    toggleExpand: () => void;
    toggleMute: () => void;
    setHowl: (howl: any) => void;
    next: () => void;
    prev: () => void;
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
    currentTrack: DEMO_PLAYLIST[0],
    playlist: DEMO_PLAYLIST,
    isPlaying: false,
    isMuted: false,
    volume: typeof window !== "undefined"
        ? parseFloat(localStorage.getItem("mk-player-volume") || "0.7")
        : 0.7,
    progress: 0,
    currentTime: 0,
    duration: 0,
    shuffle: false,
    repeatMode: "none",
    isExpanded: false,
    howl: null,

    setTrack: (track) => set({ currentTrack: track }),
    setPlaylist: (tracks) => set({ playlist: tracks }),
    setIsPlaying: (playing) => set({ isPlaying: playing }),
    setIsMuted: (muted) => set({ isMuted: muted }),
    setVolume: (vol) => {
        if (typeof window !== "undefined") {
            localStorage.setItem("mk-player-volume", String(vol));
        }
        set({ volume: vol });
    },
    setProgress: (progress) => set({ progress }),
    setCurrentTime: (time) => set({ currentTime: time }),
    setDuration: (duration) => set({ duration }),
    toggleShuffle: () => set((s) => ({ shuffle: !s.shuffle })),
    toggleRepeat: () =>
        set((s) => ({
            repeatMode:
                s.repeatMode === "none"
                    ? "all"
                    : s.repeatMode === "all"
                        ? "one"
                        : "none",
        })),
    toggleExpand: () => set((s) => ({ isExpanded: !s.isExpanded })),
    toggleMute: () => set((s) => ({ isMuted: !s.isMuted })),
    setHowl: (howl) => set({ howl }),

    next: () => {
        const { playlist, currentTrack, shuffle } = get();
        if (playlist.length === 0) return;
        const currentIndex = playlist.findIndex((t) => t.id === currentTrack?.id);
        let nextIndex: number;
        if (shuffle) {
            nextIndex = Math.floor(Math.random() * playlist.length);
        } else {
            nextIndex = (currentIndex + 1) % playlist.length;
        }
        set({ currentTrack: playlist[nextIndex] });
    },

    prev: () => {
        const { playlist, currentTrack } = get();
        if (playlist.length === 0) return;
        const currentIndex = playlist.findIndex((t) => t.id === currentTrack?.id);
        const prevIndex = currentIndex <= 0 ? playlist.length - 1 : currentIndex - 1;
        set({ currentTrack: playlist[prevIndex] });
    },
}));

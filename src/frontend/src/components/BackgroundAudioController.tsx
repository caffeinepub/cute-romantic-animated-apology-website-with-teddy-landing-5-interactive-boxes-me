import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface BackgroundAudioControllerProps {
    enabled: boolean;
}

export default function BackgroundAudioController({ enabled }: BackgroundAudioControllerProps) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isMuted, setIsMuted] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [needsUserGesture, setNeedsUserGesture] = useState(false);

    useEffect(() => {
        // Create audio element with Tamil song
        const audio = new Audio('/assets/audio/aruyirae-manipaaya.mp3');
        audio.loop = true;
        audio.volume = 0.3;
        audioRef.current = audio;

        // Add error handler for graceful failure
        audio.addEventListener('error', (e) => {
            console.warn('Audio file could not be loaded:', e);
            setIsPlaying(false);
            setNeedsUserGesture(false);
        });

        // Add event listeners to track actual playback state
        audio.addEventListener('play', () => {
            setIsPlaying(true);
            setNeedsUserGesture(false);
        });

        audio.addEventListener('pause', () => {
            setIsPlaying(false);
        });

        return () => {
            audio.pause();
            audio.src = '';
        };
    }, []);

    useEffect(() => {
        if (enabled && audioRef.current && !isPlaying && !needsUserGesture) {
            audioRef.current.play()
                .then(() => {
                    setIsPlaying(true);
                    setNeedsUserGesture(false);
                })
                .catch((error) => {
                    console.warn('Autoplay blocked, waiting for user gesture:', error);
                    setNeedsUserGesture(true);
                    setIsPlaying(false);
                });
        }
    }, [enabled, isPlaying, needsUserGesture]);

    const toggleMute = () => {
        if (audioRef.current) {
            if (isMuted || needsUserGesture) {
                // Unmute or retry playback after user gesture
                audioRef.current.play()
                    .then(() => {
                        setIsPlaying(true);
                        setIsMuted(false);
                        setNeedsUserGesture(false);
                    })
                    .catch((error) => {
                        console.warn('Audio playback failed:', error);
                        setNeedsUserGesture(true);
                    });
            } else {
                // Mute
                audioRef.current.pause();
                setIsPlaying(false);
                setIsMuted(true);
            }
        }
    };

    if (!enabled) return null;

    return (
        <button
            onClick={toggleMute}
            className="fixed top-4 right-4 z-50 p-3 rounded-full bg-card/80 backdrop-blur-sm border border-border glow-purple hover:scale-110 transition-transform"
            aria-label={isMuted || !isPlaying ? 'Unmute music' : 'Mute music'}
        >
            {isMuted || !isPlaying ? (
                <VolumeX className="w-6 h-6 text-foreground" />
            ) : (
                <Volume2 className="w-6 h-6 text-foreground" />
            )}
        </button>
    );
}

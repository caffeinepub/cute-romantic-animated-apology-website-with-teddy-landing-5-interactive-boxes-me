import { X } from 'lucide-react';
import { useState } from 'react';
import HeartShowerBurst from '../components/HeartShowerBurst';

interface Box4SurpriseProps {
    onClose: () => void;
}

export default function Box4Surprise({ onClose }: Box4SurpriseProps) {
    const [showHearts, setShowHearts] = useState(false);
    const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});

    const handlePhotoClick = () => {
        setShowHearts(true);
        setTimeout(() => setShowHearts(false), 2000);
    };

    const handleImageError = (index: number) => {
        setImageErrors(prev => ({ ...prev, [index]: true }));
    };

    const photos = [
        { src: '/assets/memories/IMG_20260211_141324-1.png', alt: 'Baby holding memory' },
        { src: '/assets/memories/IMG-20260126-WA0008.jpg', alt: 'Wedding memory' },
        { src: '/assets/memories/Snapchat-159667476.jpg', alt: 'Beach memory' }
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95 backdrop-blur-md animate-fadeIn">
            <HeartShowerBurst show={showHearts} />
            
            <div className="relative w-full max-w-2xl max-h-[90vh] bg-card border-2 border-primary/50 rounded-3xl glow-purple overflow-hidden z-10">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-full bg-background/50 hover:bg-background transition-colors z-20"
                    aria-label="Close"
                >
                    <X className="w-6 h-6" />
                </button>

                <div className="p-8 md:p-12 overflow-y-auto max-h-[90vh]">
                    <h2 className="text-3xl md:text-4xl font-romantic font-bold text-center mb-8 text-glow">
                        Surprise 🎁
                    </h2>
                    
                    <div className="mb-6 text-xl md:text-2xl font-romantic text-center text-accent">
                        Attach our special memory here ❤️
                    </div>

                    <div className="flex flex-col gap-6 items-center">
                        {photos.map((photo, index) => (
                            <div
                                key={index}
                                className="w-full max-w-md cursor-pointer group"
                                onClick={handlePhotoClick}
                            >
                                {imageErrors[index] ? (
                                    <div className="w-full aspect-square rounded-2xl border-4 border-accent glow-pink bg-card/50 flex items-center justify-center">
                                        <div className="text-center p-4">
                                            <div className="text-4xl mb-2">📷</div>
                                            <div className="text-sm text-muted-foreground font-romantic">
                                                Memory photo {index + 1}
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <img
                                        src={photo.src}
                                        alt={photo.alt}
                                        onError={() => handleImageError(index)}
                                        className="w-full aspect-square object-cover rounded-2xl border-4 border-accent glow-pink shadow-2xl group-hover:scale-105 transition-transform"
                                    />
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 text-center text-sm font-romantic text-muted-foreground">
                        Tap any photo for a surprise 💕
                    </div>
                </div>
            </div>
        </div>
    );
}

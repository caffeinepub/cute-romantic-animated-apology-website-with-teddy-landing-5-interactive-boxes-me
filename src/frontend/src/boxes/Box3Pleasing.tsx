import { X } from 'lucide-react';
import { useMemo } from 'react';

interface Box3PleasingProps {
    onClose: () => void;
}

export default function Box3Pleasing({ onClose }: Box3PleasingProps) {
    const sorryText = useMemo(() => {
        return Array(2000).fill('sorry').join(' ');
    }, []);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95 backdrop-blur-md animate-fadeIn">
            <div className="relative w-full max-w-4xl max-h-[85vh] bg-card border-2 border-primary/50 rounded-3xl glow-pink overflow-hidden">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-full bg-background/50 hover:bg-background transition-colors z-10"
                    aria-label="Close"
                >
                    <X className="w-6 h-6" />
                </button>

                <div className="p-8 md:p-12 overflow-y-auto max-h-[85vh]">
                    <h2 className="text-3xl md:text-4xl font-romantic font-bold text-center mb-6 text-glow">
                        Pleasing ❤️
                    </h2>
                    <p className="text-2xl md:text-3xl font-romantic text-center mb-8 text-accent">
                        I love you infinite times pondati 🥺❤️
                    </p>
                    <div className="relative overflow-hidden rounded-2xl bg-background/50 p-6 border border-primary/30">
                        <div className="text-base md:text-lg leading-relaxed text-foreground/80 break-words">
                            {sorryText}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

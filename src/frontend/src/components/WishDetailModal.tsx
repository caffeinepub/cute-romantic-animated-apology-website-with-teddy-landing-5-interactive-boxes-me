import { X, Heart } from 'lucide-react';
import { ValentineWish } from '../content/valentineWishes';
import { useEffect } from 'react';

interface WishDetailModalProps {
    wish: ValentineWish;
    onClose: () => void;
}

export default function WishDetailModal({ wish, onClose }: WishDetailModalProps) {
    // Prevent body scroll when modal is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    // Close on escape key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [onClose]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative w-full max-w-2xl max-h-[90vh] bg-valentine-card border-2 border-valentine-border rounded-3xl shadow-valentine-lg overflow-hidden animate-slideUp">
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 bg-valentine-card/80 backdrop-blur-sm rounded-full border border-valentine-border hover:bg-valentine-primary hover:text-white transition-all duration-300 hover:scale-110 active:scale-95"
                    aria-label="Close"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Content */}
                <div className="overflow-y-auto max-h-[90vh] p-6 md:p-10">
                    {/* Icon */}
                    <div className="text-6xl md:text-7xl text-center mb-6">
                        {wish.icon}
                    </div>

                    {/* Title */}
                    <h2 className="text-3xl md:text-4xl font-romantic font-bold text-valentine-primary text-center mb-6 text-glow-valentine">
                        {wish.title}
                    </h2>

                    {/* Full message */}
                    <div className="prose prose-valentine max-w-none">
                        {wish.fullMessage.split('\n\n').map((paragraph, index) => (
                            <p 
                                key={index}
                                className="text-valentine-text font-handwritten text-base md:text-lg leading-relaxed mb-4 last:mb-0"
                            >
                                {paragraph}
                            </p>
                        ))}
                    </div>

                    {/* Decorative hearts */}
                    <div className="flex justify-center gap-2 mt-8 text-valentine-primary">
                        <Heart className="w-5 h-5 animate-pulse" />
                        <Heart className="w-5 h-5 animate-pulse" style={{ animationDelay: '0.2s' }} />
                        <Heart className="w-5 h-5 animate-pulse" style={{ animationDelay: '0.4s' }} />
                    </div>
                </div>
            </div>
        </div>
    );
}

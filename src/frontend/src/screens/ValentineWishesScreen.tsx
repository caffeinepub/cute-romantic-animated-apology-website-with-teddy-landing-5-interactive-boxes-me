import { useState } from 'react';
import { Heart } from 'lucide-react';
import { valentineWishes } from '../content/valentineWishes';
import WishDetailModal from '../components/WishDetailModal';
import RomanticFloatingLayer from '../components/RomanticFloatingLayer';

export default function ValentineWishesScreen() {
    const [selectedWishId, setSelectedWishId] = useState<number | null>(null);

    const selectedWish = valentineWishes.find(w => w.id === selectedWishId);

    return (
        <div className="relative min-h-screen w-full overflow-x-hidden">
            {/* Background pattern */}
            <div 
                className="fixed inset-0 opacity-10"
                style={{
                    backgroundImage: 'url(/assets/generated/valentine-hearts-pattern.dim_1024x1024.png)',
                    backgroundSize: '400px 400px',
                    backgroundRepeat: 'repeat'
                }}
            />

            {/* Floating animations */}
            <RomanticFloatingLayer />

            {/* Main content */}
            <div className="relative z-10">
                {/* Hero Section */}
                <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
                    <div className="max-w-4xl w-full text-center space-y-8">
                        {/* Hero illustration */}
                        <div className="relative w-full max-w-2xl mx-auto mb-8 animate-fadeIn">
                            <img 
                                src="/assets/generated/valentine-hero.dim_1920x1080.png"
                                alt="Valentine's Day"
                                className="w-full h-auto rounded-3xl shadow-valentine"
                            />
                        </div>

                        {/* Title */}
                        <h1 className="text-5xl md:text-7xl font-romantic font-bold text-valentine-primary text-glow-valentine animate-slideUp">
                            Happy Valentine's Day! 💕
                        </h1>

                        {/* Subtitle */}
                        <p className="text-xl md:text-2xl font-handwritten text-valentine-text max-w-2xl mx-auto animate-slideUp" style={{ animationDelay: '0.1s' }}>
                            A collection of heartfelt wishes just for you
                        </p>

                        {/* CTA */}
                        <div className="animate-slideUp" style={{ animationDelay: '0.2s' }}>
                            <a 
                                href="#wishes"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-valentine-primary text-white rounded-full font-handwritten text-lg shadow-valentine hover:shadow-valentine-lg hover:scale-105 active:scale-95 transition-all duration-300"
                            >
                                <Heart className="w-5 h-5" />
                                Explore Wishes
                            </a>
                        </div>
                    </div>
                </section>

                {/* Wishes Section */}
                <section id="wishes" className="min-h-screen py-16 px-4">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-4xl md:text-5xl font-romantic font-bold text-valentine-primary text-center mb-12">
                            Sweet Messages for You
                        </h2>

                        {/* Wishes Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                            {valentineWishes.map((wish, index) => (
                                <button
                                    key={wish.id}
                                    onClick={() => setSelectedWishId(wish.id)}
                                    className="group relative p-6 md:p-8 bg-valentine-card backdrop-blur-sm border-2 border-valentine-border rounded-3xl shadow-valentine hover:shadow-valentine-lg hover:scale-105 active:scale-95 transition-all duration-300 text-left animate-fadeIn"
                                    style={{
                                        animationDelay: `${index * 0.1}s`
                                    }}
                                >
                                    {/* Icon */}
                                    <div className="text-4xl mb-4">{wish.icon}</div>
                                    
                                    {/* Title */}
                                    <h3 className="text-xl md:text-2xl font-romantic font-bold text-valentine-primary mb-3 group-hover:text-glow-valentine transition-all">
                                        {wish.title}
                                    </h3>
                                    
                                    {/* Preview */}
                                    <p className="text-valentine-text font-handwritten text-sm md:text-base line-clamp-3">
                                        {wish.preview}
                                    </p>

                                    {/* Read more indicator */}
                                    <div className="mt-4 flex items-center gap-2 text-valentine-primary font-handwritten text-sm group-hover:gap-3 transition-all">
                                        <span>Read more</span>
                                        <Heart className="w-4 h-4" />
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="py-8 px-4 text-center border-t border-valentine-border/30">
                    <p className="text-valentine-text font-handwritten text-sm">
                        © {new Date().getFullYear()} · Built with <Heart className="inline w-4 h-4 text-valentine-primary" /> using{' '}
                        <a 
                            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-valentine-primary hover:underline"
                        >
                            caffeine.ai
                        </a>
                    </p>
                </footer>
            </div>

            {/* Wish Detail Modal */}
            {selectedWish && (
                <WishDetailModal 
                    wish={selectedWish}
                    onClose={() => setSelectedWishId(null)}
                />
            )}
        </div>
    );
}

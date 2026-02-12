import { X } from 'lucide-react';
import HeartsLayer from '../components/HeartsLayer';

interface Box5FromTheHeartProps {
    onClose: () => void;
}

export default function Box5FromTheHeart({ onClose }: Box5FromTheHeartProps) {
    const letter = `My Thangam,

I've been thinking about everything, and my heart feels heavy. I know I hurt you, and that is something I can never take lightly. I spoke in anger without realizing how much my words would hurt you. I am truly, deeply sorry.

That day, I was still affected by what I was going through. I felt trapped inside my own thoughts and trauma, and instead of handling it properly, I let it come out in the wrong way. I am not trying to justify what I did — I know it was wrong. Completely wrong. But I hope you can understand that it was never from a place of not loving you.

I cannot imagine my life without you. I don't want you to walk away from me. I want to live happily with you — not just for a day, but for my entire life. I still remember how happy we were at the beach, laughing and talking without worries. That happiness… that is what I want forever with you.

You deserve to be loved gently, spoken to softly, and treated with care. I promise to be better. I promise to control my anger, to understand you more, and to never let my pain hurt you again.

Please forgive me. Please give me another chance to hold your hand and make things right.

I love you more than I can ever explain.

Forever yours ❤️`;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/98 backdrop-blur-lg animate-fadeIn">
            <HeartsLayer />
            
            <div className="relative w-full max-w-3xl max-h-[90vh] bg-gradient-to-br from-card/90 to-card/70 border-2 border-primary/50 rounded-3xl glow-pink overflow-hidden z-10 shadow-2xl">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-full bg-background/50 hover:bg-background transition-colors z-10"
                    aria-label="Close"
                >
                    <X className="w-6 h-6" />
                </button>

                <div className="p-8 md:p-12 overflow-y-auto max-h-[90vh]">
                    <h2 className="text-4xl md:text-5xl font-romantic font-bold text-center mb-10 text-glow">
                        From The Heart ❤️
                    </h2>
                    
                    <div className="prose prose-lg md:prose-xl prose-invert max-w-none">
                        <p className="text-base md:text-lg leading-relaxed text-foreground whitespace-pre-wrap font-handwritten">
                            {letter}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

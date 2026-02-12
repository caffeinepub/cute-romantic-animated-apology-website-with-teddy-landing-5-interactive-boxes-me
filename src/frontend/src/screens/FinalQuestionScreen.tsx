import StarsLayer from '../components/StarsLayer';

interface FinalQuestionScreenProps {
    onYes: () => void;
    onNo: () => void;
}

export default function FinalQuestionScreen({ onYes, onNo }: FinalQuestionScreenProps) {
    return (
        <div
            className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative"
            style={{
                backgroundImage: 'url(/assets/generated/bg-night-sky.dim_1920x1080.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
        >
            <StarsLayer />
            
            <div className="relative z-10 flex flex-col items-center gap-12 animate-fadeIn">
                <h1 className="text-4xl md:text-6xl font-romantic font-bold text-center text-glow px-4">
                    Will you accept my apology? 🥺
                </h1>

                <div className="flex flex-col sm:flex-row gap-6 md:gap-8">
                    <button
                        onClick={onYes}
                        className="px-12 py-4 text-2xl md:text-3xl font-romantic font-bold text-primary-foreground bg-accent rounded-full glow-pink hover:scale-110 active:scale-95 transition-all duration-300"
                    >
                        Yes ❤️
                    </button>
                    
                    <button
                        onClick={onNo}
                        className="px-12 py-4 text-2xl md:text-3xl font-romantic font-bold text-destructive-foreground bg-destructive rounded-full glow-purple hover:scale-110 active:scale-95 transition-all duration-300"
                    >
                        No 💔
                    </button>
                </div>
            </div>
        </div>
    );
}

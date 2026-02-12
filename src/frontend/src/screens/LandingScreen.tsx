import StarsLayer from '../components/StarsLayer';

interface LandingScreenProps {
    onClickMe: () => void;
}

export default function LandingScreen({ onClickMe }: LandingScreenProps) {
    return (
        <div
            className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative"
            style={{
                backgroundImage: 'url(/assets/generated/bg-night-sky.dim_1920x1080.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
            }}
        >
            <StarsLayer />
            
            <div className="relative z-10 flex flex-col items-center gap-8 animate-fadeIn">
                <div className="animate-float">
                    <img
                        src="/assets/generated/teddy-sad.dim_1024x1024.png"
                        alt="Sad teddy bear"
                        className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-2xl"
                    />
                </div>

                <button
                    onClick={onClickMe}
                    className="px-12 py-4 text-2xl md:text-3xl font-romantic font-bold text-primary-foreground bg-primary rounded-full glow-pink hover:scale-105 active:scale-95 transition-all duration-300 animate-pulse-glow"
                >
                    Click Me 🥺
                </button>
            </div>
        </div>
    );
}

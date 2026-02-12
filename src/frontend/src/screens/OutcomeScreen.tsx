import { useEffect, useState } from 'react';
import ConfettiHeartsHugs from '../components/ConfettiHeartsHugs';
import StarsLayer from '../components/StarsLayer';

interface OutcomeScreenProps {
    outcome: 'yes' | 'no';
    onComplete: () => void;
}

export default function OutcomeScreen({ outcome, onComplete }: OutcomeScreenProps) {
    const [showAnimation, setShowAnimation] = useState(false);

    useEffect(() => {
        if (outcome === 'yes') {
            setTimeout(() => setShowAnimation(true), 100);
        }
    }, [outcome]);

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
            {outcome === 'yes' && <ConfettiHeartsHugs />}
            
            <div className="relative z-10 flex flex-col items-center gap-8 animate-fadeIn">
                {outcome === 'yes' ? (
                    <>
                        <div className={showAnimation ? 'animate-teddyHug' : ''}>
                            <img
                                src="/assets/generated/teddy-sad.dim_1024x1024.png"
                                alt="Happy teddy bear"
                                className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-2xl"
                            />
                        </div>
                        <h1 className="text-3xl md:text-5xl font-romantic font-bold text-center text-glow px-4">
                            Thank you for forgiving me, my love 🥺❤️
                        </h1>
                    </>
                ) : (
                    <>
                        <div className="animate-float">
                            <img
                                src="/assets/generated/teddy-sad.dim_1024x1024.png"
                                alt="Sad teddy bear"
                                className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-2xl"
                            />
                        </div>
                        <h1 className="text-3xl md:text-5xl font-romantic font-bold text-center text-glow px-4">
                            I will keep trying until you smile again 🥺
                        </h1>
                    </>
                )}

                <button
                    onClick={onComplete}
                    className="mt-8 px-10 py-3 text-xl md:text-2xl font-romantic font-bold text-primary-foreground bg-primary rounded-full glow-purple hover:scale-105 transition-all"
                >
                    Continue 💕
                </button>
            </div>
        </div>
    );
}

import { useState } from 'react';
import GlowingCardGrid from '../components/GlowingCardGrid';
import Box1Apologize from '../boxes/Box1Apologize';
import Box2Guilty from '../boxes/Box2Guilty';
import Box3Pleasing from '../boxes/Box3Pleasing';
import Box4Surprise from '../boxes/Box4Surprise';
import Box5FromTheHeart from '../boxes/Box5FromTheHeart';

interface MainBoxesScreenProps {
    onComplete: () => void;
}

type BoxId = 1 | 2 | 3 | 4 | 5 | null;

export default function MainBoxesScreen({ onComplete }: MainBoxesScreenProps) {
    const [openBox, setOpenBox] = useState<BoxId>(null);

    const handleBoxOpen = (boxId: number) => {
        setOpenBox(boxId as BoxId);
    };

    const handleBoxClose = () => {
        setOpenBox(null);
    };

    const boxes = [
        { id: 1, label: 'Apologize 🥺' },
        { id: 2, label: 'Guilty 💔' },
        { id: 3, label: 'Pleasing ❤️' },
        { id: 4, label: 'Surprise 🎁' },
        { id: 5, label: 'From The Heart ❤️' }
    ];

    return (
        <div
            className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative"
            style={{
                backgroundImage: 'url(/assets/generated/bg-sorry-pattern.dim_1920x1080.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'repeat'
            }}
        >
            <div className="relative z-10 w-full max-w-6xl">
                <GlowingCardGrid boxes={boxes} onBoxClick={handleBoxOpen} />

                <div className="mt-12 flex justify-center animate-slideUp">
                    <button
                        onClick={onComplete}
                        className="px-8 py-3 text-xl font-romantic font-bold text-primary-foreground bg-accent rounded-full glow-pink hover:scale-105 transition-all"
                    >
                        Continue 💕
                    </button>
                </div>
            </div>

            {openBox === 1 && <Box1Apologize onClose={handleBoxClose} />}
            {openBox === 2 && <Box2Guilty onClose={handleBoxClose} />}
            {openBox === 3 && <Box3Pleasing onClose={handleBoxClose} />}
            {openBox === 4 && <Box4Surprise onClose={handleBoxClose} />}
            {openBox === 5 && <Box5FromTheHeart onClose={handleBoxClose} />}
        </div>
    );
}

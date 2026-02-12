import { useEffect, useState } from 'react';

interface HeartShowerBurstProps {
    show: boolean;
}

export default function HeartShowerBurst({ show }: HeartShowerBurstProps) {
    const [hearts, setHearts] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([]);

    useEffect(() => {
        if (show) {
            // Generate 30 hearts with random positions and timings
            const newHearts = Array.from({ length: 30 }, (_, i) => ({
                id: Date.now() + i,
                left: Math.random() * 100,
                delay: Math.random() * 0.5,
                duration: 1.5 + Math.random() * 1
            }));
            setHearts(newHearts);
        }
    }, [show]);

    if (!show) return null;

    return (
        <div className="fixed inset-0 z-40 pointer-events-none overflow-hidden">
            {hearts.map((heart) => (
                <div
                    key={heart.id}
                    className="absolute text-4xl md:text-5xl animate-heartShower"
                    style={{
                        left: `${heart.left}%`,
                        top: '-10%',
                        animationDelay: `${heart.delay}s`,
                        animationDuration: `${heart.duration}s`
                    }}
                >
                    ❤️
                </div>
            ))}
        </div>
    );
}

import { useEffect, useState } from 'react';

interface Heart {
    id: number;
    x: number;
    delay: number;
    duration: number;
    size: number;
}

export default function HeartsLayer() {
    const [hearts, setHearts] = useState<Heart[]>([]);

    useEffect(() => {
        const generatedHearts: Heart[] = [];
        for (let i = 0; i < 15; i++) {
            generatedHearts.push({
                id: i,
                x: Math.random() * 100,
                delay: Math.random() * 8,
                duration: Math.random() * 4 + 6,
                size: Math.random() * 20 + 20
            });
        }
        setHearts(generatedHearts);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
            {hearts.map((heart) => (
                <div
                    key={heart.id}
                    className="absolute text-glow-pink animate-heartFloat"
                    style={{
                        left: `${heart.x}%`,
                        fontSize: `${heart.size}px`,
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

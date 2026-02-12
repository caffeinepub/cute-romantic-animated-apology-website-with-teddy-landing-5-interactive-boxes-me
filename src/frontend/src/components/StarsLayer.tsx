import { useEffect, useState } from 'react';

interface Star {
    id: number;
    x: number;
    y: number;
    size: number;
    duration: number;
    delay: number;
}

export default function StarsLayer() {
    const [stars, setStars] = useState<Star[]>([]);

    useEffect(() => {
        const generatedStars: Star[] = [];
        for (let i = 0; i < 50; i++) {
            generatedStars.push({
                id: i,
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: Math.random() * 3 + 1,
                duration: Math.random() * 3 + 2,
                delay: Math.random() * 2
            });
        }
        setStars(generatedStars);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
            {stars.map((star) => (
                <div
                    key={star.id}
                    className="absolute rounded-full bg-white animate-twinkle"
                    style={{
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        width: `${star.size}px`,
                        height: `${star.size}px`,
                        animationDuration: `${star.duration}s`,
                        animationDelay: `${star.delay}s`,
                        boxShadow: '0 0 4px rgba(255, 255, 255, 0.8)'
                    }}
                />
            ))}
        </div>
    );
}

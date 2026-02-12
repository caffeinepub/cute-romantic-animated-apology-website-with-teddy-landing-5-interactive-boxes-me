import { useEffect, useState } from 'react';

interface Particle {
    id: number;
    x: number;
    delay: number;
    duration: number;
    emoji: string;
}

export default function ConfettiHeartsHugs() {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        const emojis = ['❤️', '💕', '💖', '💗', '💓', '💝', '🤗', '🫂', '💞'];
        const generatedParticles: Particle[] = [];
        for (let i = 0; i < 30; i++) {
            generatedParticles.push({
                id: i,
                x: Math.random() * 100,
                delay: Math.random() * 3,
                duration: Math.random() * 2 + 2,
                emoji: emojis[Math.floor(Math.random() * emojis.length)]
            });
        }
        setParticles(generatedParticles);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
            {particles.map((particle) => (
                <div
                    key={particle.id}
                    className="absolute text-4xl animate-confettiDrop"
                    style={{
                        left: `${particle.x}%`,
                        top: '-10%',
                        animationDelay: `${particle.delay}s`,
                        animationDuration: `${particle.duration}s`
                    }}
                >
                    {particle.emoji}
                </div>
            ))}
        </div>
    );
}

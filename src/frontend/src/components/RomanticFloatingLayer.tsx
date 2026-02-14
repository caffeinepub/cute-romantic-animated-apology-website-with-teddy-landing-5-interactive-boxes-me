import { useEffect, useState } from 'react';

interface FloatingParticle {
    id: number;
    x: number;
    y: number;
    delay: number;
    duration: number;
    size: number;
    type: 'heart' | 'sparkle';
}

export default function RomanticFloatingLayer() {
    const [particles, setParticles] = useState<FloatingParticle[]>([]);

    useEffect(() => {
        const generatedParticles: FloatingParticle[] = [];
        
        // Generate hearts
        for (let i = 0; i < 12; i++) {
            generatedParticles.push({
                id: i,
                x: Math.random() * 100,
                y: Math.random() * 100,
                delay: Math.random() * 8,
                duration: Math.random() * 4 + 8,
                size: Math.random() * 15 + 20,
                type: 'heart'
            });
        }

        // Generate sparkles
        for (let i = 12; i < 20; i++) {
            generatedParticles.push({
                id: i,
                x: Math.random() * 100,
                y: Math.random() * 100,
                delay: Math.random() * 6,
                duration: Math.random() * 3 + 4,
                size: Math.random() * 10 + 15,
                type: 'sparkle'
            });
        }

        setParticles(generatedParticles);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {particles.map((particle) => (
                <div
                    key={particle.id}
                    className={`absolute ${particle.type === 'heart' ? 'animate-floatHeart' : 'animate-twinkle'}`}
                    style={{
                        left: `${particle.x}%`,
                        top: particle.type === 'sparkle' ? `${particle.y}%` : 'auto',
                        bottom: particle.type === 'heart' ? '0' : 'auto',
                        fontSize: `${particle.size}px`,
                        animationDelay: `${particle.delay}s`,
                        animationDuration: `${particle.duration}s`,
                        opacity: particle.type === 'sparkle' ? 0.6 : 0.8
                    }}
                >
                    {particle.type === 'heart' ? '💕' : '✨'}
                </div>
            ))}
        </div>
    );
}

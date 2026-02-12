interface Box {
    id: number;
    label: string;
}

interface GlowingCardGridProps {
    boxes: Box[];
    onBoxClick: (id: number) => void;
}

export default function GlowingCardGrid({ boxes, onBoxClick }: GlowingCardGridProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 animate-fadeIn">
            {boxes.map((box, index) => (
                <button
                    key={box.id}
                    onClick={() => onBoxClick(box.id)}
                    className="group relative p-8 md:p-10 bg-card/80 backdrop-blur-sm border-2 border-primary/50 rounded-3xl glow-purple hover:glow-pink hover:scale-105 active:scale-95 transition-all duration-300 animate-float-slow"
                    style={{
                        animationDelay: `${index * 0.1}s`
                    }}
                >
                    <div className="text-2xl md:text-3xl font-romantic font-bold text-foreground text-center group-hover:text-glow transition-colors">
                        {box.label}
                    </div>
                </button>
            ))}
        </div>
    );
}

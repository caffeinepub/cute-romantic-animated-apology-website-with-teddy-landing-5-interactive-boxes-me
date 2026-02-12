import { X } from 'lucide-react';

interface Box2GuiltyProps {
    onClose: () => void;
}

export default function Box2Guilty({ onClose }: Box2GuiltyProps) {
    const text = `Thangam please pattu poiratha enna vitu please ma thangam please pattu 🥺🥺🥺 enaku unoda Happy ah vazhanum ma romba romba romba romba romba 🥺🥺 anaiku namba beach la irunthom la avlo Happ ah pesitu romba santhosham ah apdi Venum ah enaku life full ah please thangam enna manichu ethuko ma please ma 🥺🥺 
Ne na papa elarum romba happy ah irukanum ma please thangam please pattu ma 🥺🥺 extremely sorry pattu ma please 🥺🥺`;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95 backdrop-blur-md animate-fadeIn">
            <div className="relative w-full max-w-2xl max-h-[80vh] bg-card border-2 border-primary/50 rounded-3xl glow-purple overflow-hidden">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-full bg-background/50 hover:bg-background transition-colors z-10"
                    aria-label="Close"
                >
                    <X className="w-6 h-6" />
                </button>

                <div className="p-8 md:p-12 overflow-y-auto max-h-[80vh]">
                    <h2 className="text-3xl md:text-4xl font-romantic font-bold text-center mb-8 text-glow">
                        Guilty 💔
                    </h2>
                    <p className="text-lg md:text-xl leading-relaxed text-foreground whitespace-pre-wrap">
                        {text}
                    </p>
                </div>
            </div>
        </div>
    );
}

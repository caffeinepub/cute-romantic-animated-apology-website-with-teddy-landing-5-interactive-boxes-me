import { X } from 'lucide-react';

interface Box1ApologizeProps {
    onClose: () => void;
}

export default function Box1Apologize({ onClose }: Box1ApologizeProps) {
    const text = `Thangam sorry pattu 🥺nethu kovam la theriyama pesiten extremely sorry pattu please manichiru 🥺 anaiku nadantha trauma la affect agi apdi pesiten ma please thangam manichiru ma please 🥺💔 un kaal la vilunthu Kenjiren please thangam poiratha enna vitu please please ma🥺🥺🥺💔 ennala mudiyathu pattu ne ilama🥺🥺 manichiru ma please ma va ma vanthu pesu thangam please pattu 🥺🥺 na pannathu full ah thappu thaan but konjam ennaiyum purinjiko ma adhulerthu veliya vara mudiyama apdi pesiten adha na justify pannala but sorry thangam extremely please pattu manichiru🥺🥺🥺💔`;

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
                        Apologize 🥺
                    </h2>
                    <p className="text-lg md:text-xl leading-relaxed text-foreground whitespace-pre-wrap">
                        {text}
                    </p>
                </div>
            </div>
        </div>
    );
}

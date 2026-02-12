import StarsLayer from '../components/StarsLayer';
import HeartsLayer from '../components/HeartsLayer';

export default function EndMessageScreen() {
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
            <HeartsLayer />
            
            <div className="relative z-10 flex flex-col items-center gap-8 animate-fadeIn">
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-romantic font-bold text-center text-glow px-4 leading-relaxed">
                    If you are seeing this… please call me 🥺❤️ I'm waiting.
                </h1>
            </div>

            <footer className="absolute bottom-4 left-0 right-0 text-center text-sm text-muted-foreground px-4">
                <p>
                    © {new Date().getFullYear()} · Built with ❤️ using{' '}
                    <a
                        href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                            typeof window !== 'undefined' ? window.location.hostname : 'apology-site'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-foreground transition-colors"
                    >
                        caffeine.ai
                    </a>
                </p>
            </footer>
        </div>
    );
}

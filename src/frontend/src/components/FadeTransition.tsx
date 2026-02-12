import { useEffect, useState } from 'react';

interface FadeTransitionProps {
    show: boolean;
    children: React.ReactNode;
}

export default function FadeTransition({ show, children }: FadeTransitionProps) {
    const [shouldRender, setShouldRender] = useState(show);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (show) {
            setShouldRender(true);
            setTimeout(() => setIsVisible(true), 10);
        } else {
            setIsVisible(false);
            const timer = setTimeout(() => setShouldRender(false), 500);
            return () => clearTimeout(timer);
        }
    }, [show]);

    if (!shouldRender) return null;

    return (
        <div
            className={`fixed inset-0 transition-opacity duration-500 ${
                isVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
        >
            {children}
        </div>
    );
}

import { useState, useEffect, useCallback } from 'react';

interface AnimatedHeroImagesProps {
    images?: string[];
    interval?: number;
    transitionDuration?: number;
}

// Healthcare-themed images for the hero section
export const heroImages = [
    'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1920&q=80', // Female doctor smiling
    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&q=80', // Telemedicine consultation
    'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1920&q=80', // Doctor with patient
    'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1920&q=80', // Medical equipment
    'https://images.unsplash.com/photo-1551076805-e1869033e561?w=1920&q=80', // Healthcare professional
];

export function AnimatedHeroImages({
    images = heroImages,
    interval = 3000,
    transitionDuration = 800,
}: AnimatedHeroImagesProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
    const [imagesLoaded, setImagesLoaded] = useState<boolean[]>([]);

    // Check for reduced motion preference
    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        setPrefersReducedMotion(mediaQuery.matches);

        const handleChange = (e: MediaQueryListEvent) => {
            setPrefersReducedMotion(e.matches);
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    // Preload all images
    useEffect(() => {
        const loadStates = new Array(images.length).fill(false);

        images.forEach((src, index) => {
            const img = new Image();
            img.onload = () => {
                loadStates[index] = true;
                setImagesLoaded([...loadStates]);
            };
            img.src = src;
        });
    }, [images]);

    // Auto-advance with smooth transition
    const advanceImage = useCallback(() => {
        if (prefersReducedMotion) return;

        setIsTransitioning(true);

        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
            setIsTransitioning(false);
        }, transitionDuration);
    }, [images.length, prefersReducedMotion, transitionDuration]);

    useEffect(() => {
        if (prefersReducedMotion) return;

        const timer = setInterval(advanceImage, interval);
        return () => clearInterval(timer);
    }, [advanceImage, interval, prefersReducedMotion]);

    // If reduced motion is preferred, show only the first image statically
    if (prefersReducedMotion) {
        return (
            <div className="absolute inset-0 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-auto"
                    style={{ backgroundImage: `url('${images[0]}')` }}
                />
            </div>
        );
    }

    return (
        <div className="absolute inset-0 overflow-hidden">
            {images.map((image, index) => {
                const isActive = index === currentIndex;
                const isPrev = index === (currentIndex - 1 + images.length) % images.length;

                return (
                    <div
                        key={index}
                        className="absolute inset-0 will-change-transform"
                        style={{
                            backgroundImage: `url('${image}')`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                            opacity: isActive ? 1 : 0,
                            transform: isActive
                                ? 'translateY(0)'
                                : isTransitioning && isPrev
                                    ? 'translateY(-8px)'
                                    : 'translateY(8px)',
                            transition: `opacity ${transitionDuration}ms ease-in-out, transform ${transitionDuration}ms ease-in-out`,
                            zIndex: isActive ? 2 : 1,
                        }}
                        aria-hidden={!isActive}
                    />
                );
            })}

            {/* Preload hidden images */}
            <div className="sr-only" aria-hidden="true">
                {images.map((src, index) => (
                    <link key={index} rel="preload" as="image" href={src} />
                ))}
            </div>
        </div>
    );
}

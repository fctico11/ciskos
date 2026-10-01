import { useEffect, useRef, useState } from 'react';

export default function Reveal({ children, className = '', delay = 0, as = 'div', ...rest }) {
    const Tag = as;
    const [visible, setVisible] = useState(false);
    const [delayActive, setDelayActive] = useState(true);
    const ref = useRef(null);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;

        const rect = node.getBoundingClientRect();
        const alreadyInView = rect.top < window.innerHeight && rect.bottom > 0;
        if (alreadyInView) {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0, rootMargin: '0px 0px -10% 0px' }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    // The stagger delay should only affect the one-time entrance transition. Left in
    // place indefinitely, it also delays any later transition the consumer drives via
    // its own className (e.g. an active-state highlight), making that lag behind
    // whatever triggered it. Drop it once the entrance has had time to finish.
    useEffect(() => {
        if (!visible) return;
        const timeout = setTimeout(() => setDelayActive(false), delay + 500);
        return () => clearTimeout(timeout);
    }, [visible, delay]);

    return (
        <Tag
            ref={ref}
            className={`transition-all duration-500 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'} ${className}`}
            style={delayActive ? { transitionDelay: `${delay}ms` } : undefined}
            {...rest}
        >
            {children}
        </Tag>
    );
}

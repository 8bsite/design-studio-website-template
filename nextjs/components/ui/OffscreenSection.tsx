'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

type Props = ComponentProps<'section'> & { as?: 'section' | 'footer' };

/** A section or footer that gets the class is-offscreen while it is outside the viewport (its CSS pauses animations then). */
export default function OffscreenSection({ as = 'section', ...props }: Props) {
  const ref = useRef<HTMLElement>(null);
  // null until the section has first been off screen; after that the class attribute stays (empty when on screen), as classList.toggle leaves it.
  const [offscreen, setOffscreen] = useState<boolean | null>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setOffscreen(prev => (prev === null && entry.isIntersecting ? null : !entry.isIntersecting)); });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const className = offscreen === null ? undefined : offscreen ? 'is-offscreen' : '';
  return as === 'footer'
    ? <footer ref={ref} {...(props as ComponentProps<'footer'>)} className={className} />
    : <section ref={ref} {...props} className={className} />;
}

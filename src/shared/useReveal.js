import { useEffect, useRef, useState } from 'react';

export default function useReveal(options = { threshold: 0.15, once: true }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (options.once) obs.disconnect();
        } else if (!options.once) {
          setVisible(false);
        }
      },
      { threshold: options.threshold ?? 0.15 },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [options.once, options.threshold]);

  return [ref, visible];
}

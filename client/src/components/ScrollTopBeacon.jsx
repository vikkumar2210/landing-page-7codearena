import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollTopBeacon() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 180);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function scrollToHero() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <button
      type="button"
      className={`scroll-beacon ${visible ? 'scroll-beacon--visible' : ''}`}
      onClick={scrollToHero}
      aria-label="Back to Hero section"
      title="Back to top"
    >
      <span className="scroll-beacon-pulse" aria-hidden="true" />
      <span className="scroll-beacon-dot" aria-hidden="true" />
      <ArrowUp size={17} strokeWidth={2.5} />
    </button>
  );
}

import { useEffect, useState } from 'react';

export default function TypewriterText({
  words = ['7CODEARENA'],
  typingSpeed = 115,
  deletingSpeed = 65,
  pauseAfterType = 1900,
  pauseAfterDelete = 420,
  className = '',
}) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let delay = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && text === current) {
      delay = pauseAfterType;
    } else if (isDeleting && text === '') {
      delay = pauseAfterDelete;
    } else if (!isDeleting) {
      // Subtle human typing rhythm
      delay = typingSpeed + Math.floor((text.length % 3) * 18);
    }

    const timer = setTimeout(() => {
      if (!isDeleting && text === current) {
        setIsDeleting(true);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      } else if (isDeleting) {
        setText(current.slice(0, text.length - 1));
      } else {
        setText(current.slice(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseAfterType, pauseAfterDelete]);

  return (
    <span className={`typewriter-wrap ${className}`} aria-label={words[0]}>
      <span className="typewriter-text">{text}</span>
      <span className="typewriter-caret" aria-hidden="true" />
    </span>
  );
}

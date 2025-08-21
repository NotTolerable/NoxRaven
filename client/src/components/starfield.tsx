import { useEffect, useRef } from "react";

export default function Starfield() {
  const starfieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const createStars = () => {
      const starfield = starfieldRef.current;
      if (!starfield) return;

      const starCount = 100;
      
      for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = Math.random() * 3 + 1 + 'px';
        star.style.height = star.style.width;
        star.style.animationDelay = Math.random() * 4 + 's';
        starfield.appendChild(star);
      }
    };

    createStars();

    // Cleanup function to remove stars
    return () => {
      const starfield = starfieldRef.current;
      if (starfield) {
        starfield.innerHTML = '';
      }
    };
  }, []);

  return <div ref={starfieldRef} className="starfield"></div>;
}

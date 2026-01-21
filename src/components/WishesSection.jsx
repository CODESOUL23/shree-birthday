import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import "./WishesSection.css";

function WishesSection({ isActive }) {
  const [revealed, setRevealed] = useState(false);
  const cardsRef = useRef([]);
  const titleRef = useRef(null);

  const wishes = [
    {
      icon: "💫",
      title: "My Promise",
      text: "I promise to always be there for you, through every joy and every storm.",
    },
    {
      icon: "🌹",
      title: "My Wish",
      text: "May all your dreams come true, and may I be lucky enough to watch them unfold.",
    },
    {
      icon: "💝",
      title: "My Love",
      text: "Every day with you is a gift, and I cherish every moment we share together.",
    },
    {
      icon: "✨",
      title: "My Hope",
      text: "I hope this year brings you endless happiness and all the love you deserve.",
    },
    {
      icon: "🦋",
      title: "My Dream",
      text: "To see you smile every single day and be the reason behind that beautiful smile.",
    },
    {
      icon: "💖",
      title: "Forever",
      text: "No matter where life takes us, my heart will always find its way back to you.",
    },
  ];

  useEffect(() => {
    if (isActive && !revealed) {
      setRevealed(true);

      // Animate title
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: -30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "back.out(1.4)" }
      );

      // Stagger animation for cards
      gsap.fromTo(
        cardsRef.current,
        {
          opacity: 0,
          y: 60,
          scale: 0.8,
          rotationX: 45,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationX: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: "back.out(1.2)",
          delay: 0.3,
        }
      );
    }
  }, [isActive, revealed]);

  // Hover animation handlers
  const handleMouseEnter = (index) => {
    gsap.to(cardsRef.current[index], {
      scale: 1.05,
      y: -10,
      boxShadow: "0 20px 40px rgba(233, 30, 99, 0.3)",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (index) => {
    gsap.to(cardsRef.current[index], {
      scale: 1,
      y: 0,
      boxShadow: "0 10px 30px rgba(233, 30, 99, 0.15)",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  return (
    <section className="wishes-section">
      <h2 ref={titleRef}>💕 Wishes & Promises 💕</h2>
      
      <div className="wishes-grid">
        {wishes.map((wish, index) => (
          <div
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            className="wish-card"
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={() => handleMouseLeave(index)}
          >
            <div className="wish-icon">{wish.icon}</div>
            <h3 className="wish-title">{wish.title}</h3>
            <p className="wish-text">{wish.text}</p>
            <div className="wish-sparkle sparkle-1">✦</div>
            <div className="wish-sparkle sparkle-2">✦</div>
            <div className="wish-sparkle sparkle-3">✧</div>
          </div>
        ))}
      </div>

      <div className="floating-hearts">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="floating-heart"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
            }}
          >
            {["💕", "💗", "💖", "💝", "🩷"][Math.floor(Math.random() * 5)]}
          </div>
        ))}
      </div>
    </section>
  );
}

export default WishesSection;

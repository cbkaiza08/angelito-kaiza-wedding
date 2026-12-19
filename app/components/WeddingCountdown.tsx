
"use client";

import { useEffect, useState } from "react";

export default function WeddingCountdown() {
  const weddingDate = new Date("2027-01-15T00:00:00+08:00").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const difference = weddingDate - Date.now();

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "ARAW", value: timeLeft.days },
    { label: "ORAS", value: timeLeft.hours },
    { label: "MINUTO", value: timeLeft.minutes },
    { label: "SEGUNDO", value: timeLeft.seconds },
  ];

  return (
    <section className="countdown-section">

      <p className="countdown-overline">
        MAGSISIMULA ANG ATING WALANG HANGGAN SA
      </p>

      <h2>Patungo sa Ating Walang Hanggan</h2>

      <p className="countdown-subtitle">
        Hanggang sa Ating Pagsasabi ng "Opo"
      </p>

      <div className="countdown-grid">
        {units.map((unit) => (
          <div className="countdown-item" key={unit.label}>
            <span className="countdown-number">
              {String(unit.value).padStart(2, "0")}
            </span>

            <span className="countdown-label">
              {unit.label}
            </span>
          </div>
        ))}
      </div>

      <div className="countdown-date">
        IKA-15 NG ENERO, 2027
      </div>

      <p className="countdown-names">
        Angelito at Kaiza
      </p>

    </section>
  );
}

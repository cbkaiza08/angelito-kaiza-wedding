
"use client";

import { useEffect, useRef, useState } from "react";

const songs = [
  {
    title: "Palagi",
    src: "/music/palagi.mp3",
  },
  {
    title: "Libu-libong Buwan",
    src: "/music/libu-libong-buwan.mp3",
  },
];

export default function WeddingMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const hasStarted = useRef(false);

  const [currentSong, setCurrentSong] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const playMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      await audio.play();
      hasStarted.current = true;
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    const startOnInteraction = () => {
      if (!hasStarted.current) {
        playMusic();
      }
    };

    document.addEventListener("click", startOnInteraction);
    document.addEventListener("touchstart", startOnInteraction);
    document.addEventListener("keydown", startOnInteraction);

    return () => {
      document.removeEventListener("click", startOnInteraction);
      document.removeEventListener("touchstart", startOnInteraction);
      document.removeEventListener("keydown", startOnInteraction);
    };
  }, []);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    }
  }, [currentSong, isPlaying]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      await playMusic();
    }
  };

  const changeSong = (direction: number) => {
    setCurrentSong((current) =>
      (current + direction + songs.length) % songs.length
    );
  };

  return (
    <div className="wedding-music">
      <audio
        ref={audioRef}
        src={songs[currentSong].src}
        preload="auto"
        onEnded={() => changeSong(1)}
      />

      <span className="music-note">♫</span>

      <div className="music-info">
        <span className="music-label">NOW PLAYING</span>
        <span className="music-title">
          {songs[currentSong].title}
        </span>
      </div>

      <button onClick={() => changeSong(-1)} aria-label="Previous song">
        ⏮
      </button>

      <button
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? "Ⅱ" : "▶"}
      </button>

      <button onClick={() => changeSong(1)} aria-label="Next song">
        ⏭
      </button>
    </div>
  );
}


"use client";

import { useState } from "react";

const photos = [
  "/prenup/one.jpg",
  "/prenup/two.jpg",
  "/prenup/three.jpg",
  "/prenup/four.jpg",
  "/prenup/five.jpg",
  "/prenup/six.jpg",
  "/prenup/seven.jpg",
  "/prenup/eight.jpg",
  "/prenup/nine.jpg",
  "/prenup/ten.jpg",
    
];

export default function MemoriesSlideshow() {
  const [current, setCurrent] = useState(0);

  const previous = () => {
    setCurrent((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const next = () => {
    setCurrent((prev) => (prev + 1) % photos.length);
  };

  const left = (current - 1 + photos.length) % photos.length;
  const right = (current + 1) % photos.length;

  return (
    <section id="memories" className="memories-section">

      <h2 className="memories-title">
        Ang Aming mga Larawan
      </h2>

      <div className="wedding-carousel">

        <button
          className="carousel-arrow left-arrow"
          onClick={previous}
          aria-label="Previous photos"
        >
          &#10094;
        </button>

        <div className="carousel-gallery">

          <img
            src={photos[left]}
            className="carousel-photo side-photo"
            alt="Previous wedding photo"
            onClick={previous}
          />

          <img
            key={current}
            src={photos[current]}
            className="carousel-photo main-photo"
            alt="Featured wedding photo"
          />

          <img
            src={photos[right]}
            className="carousel-photo side-photo"
            alt="Next wedding photo"
            onClick={next}
          />

        </div>

        <button
          className="carousel-arrow right-arrow"
          onClick={next}
          aria-label="Next photos"
        >
          &#10095;
        </button>

      </div>
<p className="photo-counter">
  {current + 1} / {photos.length}
</p>
    </section>
  );
}

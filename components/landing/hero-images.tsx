"use client";

import { useState } from "react";
import { HeroImageCard } from "./hero-image-card";

const images = [
  {
    src: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2674&auto=format&fit=crop",
    alt: "Analytics Dashboard",
  },
  {
    src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
    alt: "Growth Metrics",
  },
  {
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2500&auto=format&fit=crop",
    alt: "Engagement Analytics",
  },
];

export function HeroImages() {
  const [loaded, setLoaded] = useState<boolean[]>(Array(images.length).fill(false));
  const [errors, setErrors] = useState<boolean[]>(Array(images.length).fill(false));

  const handleImageLoad = (index: number) => {
    setLoaded(prev => {
      const newLoaded = [...prev];
      newLoaded[index] = true;
      return newLoaded;
    });
  };

  const handleImageError = (index: number) => {
    setErrors(prev => {
      const newErrors = [...prev];
      newErrors[index] = true;
      return newErrors;
    });
  };

  return (
    <div className="relative mx-auto max-w-[640px] pt-12">
      <div className="relative aspect-[4/3] w-full">
        {images.map((image, index) => (
          <HeroImageCard
            key={index}
            {...image}
            index={index}
            isLoaded={loaded[index]}
            hasError={errors[index]}
            onLoad={() => handleImageLoad(index)}
            onError={() => handleImageError(index)}
          />
        ))}
      </div>
    </div>
  );
}
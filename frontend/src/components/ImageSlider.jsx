import React, { useEffect, useState } from "react";

const images = ["https://images.pexels.com/photos/963486/pexels-photo-963486.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "https://images.pexels.com/photos/12941840/pexels-photo-12941840.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"];

export const ImageSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000); // 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-screen bg-red-600 overflow-hidden relative">
      <div className="w-full h-full flex transition-transform duration-1000"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Slide ${index}`}
            className="w-full object-cover flex-shrink-0"
          />
        ))}
      </div>
    </div>
  );
};

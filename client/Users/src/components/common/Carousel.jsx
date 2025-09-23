import { useState } from "react";

const Carousel = ({ slides }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative w-full h-[400px] overflow-hidden rounded-2xl shadow-xl border border-green-100/50 bg-gradient-to-br from-white/60 via-green-50/60 to-emerald-50/60 backdrop-blur-md">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-700 ease-in-out ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide}
            className="w-full h-full object-cover rounded-2xl"
            alt={`Turf ${index + 1}`}
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent rounded-2xl"></div>
        </div>
      ))}

      {/* Navigation buttons */}
      <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2 z-10">
        <button
          onClick={prevSlide}
          className="btn btn-circle border-2 border-green-400/70 bg-white/70 backdrop-blur-md text-green-700 hover:bg-gradient-to-r hover:from-green-500 hover:to-emerald-500 hover:text-white shadow-lg transition-all duration-300"
        >
          ❮
        </button>
        <button
          onClick={nextSlide}
          className="btn btn-circle border-2 border-green-400/70 bg-white/70 backdrop-blur-md text-green-700 hover:bg-gradient-to-r hover:from-green-500 hover:to-emerald-500 hover:text-white shadow-lg transition-all duration-300"
        >
          ❯
        </button>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-gradient-to-r from-green-500 to-emerald-500 scale-125 shadow-md"
                : "bg-green-200/60 hover:bg-green-300"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Carousel;

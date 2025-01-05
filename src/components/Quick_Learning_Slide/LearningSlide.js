import React, { useState, useRef } from "react";
import "./LearningSlide.css";
import { MdKeyboardArrowRight } from "react-icons/md";

const LearningSlide = () => {
  const slides = [
    "https://via.placeholder.com/300x400?text=Slide+1",
    "https://via.placeholder.com/300x400?text=Slide+2",
    "https://via.placeholder.com/300x400?text=Slide+3",
    "https://via.placeholder.com/300x400?text=Slide+4",
    "https://via.placeholder.com/300x400?text=Slide+5",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragStart, setDragStart] = useState(0);
  const [dragEnd, setDragEnd] = useState(0);
  const carouselRef = useRef(null);

  const handleDragStart = (e) => {
    setDragStart(e.clientX);
  };

  const handleDragEnd = (e) => {
    setDragEnd(e.clientX);
    if (dragStart > e.clientX + 50) {
      // Dragging left
      handleNext();
    } else if (dragStart < e.clientX - 50) {
      // Dragging right
      handlePrev();
    }
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    );
  };
  return (
    <>
      <div className="learning-slide-container">
        <div className="offering-courses-upper">
          <div>
            {" "}
            <h1>Quick Learning </h1>
            <p>Short Feel of Your Learning</p>
          </div>

          <button>
            View All
            <MdKeyboardArrowRight />
          </button>
        </div>
        <p style={{ border: "1px solid #efefef`" }}></p>
        <div className="learning-slide-lower">
          <div className="carousel-container">
            <div
              className="carousel-wrapper"
              ref={carouselRef}
              onMouseDown={handleDragStart}
              onMouseUp={handleDragEnd}
              onMouseLeave={handleDragEnd}
            >
              {slides.map((slide, index) => {
                let position = "nextSlide";
                if (index === currentIndex) position = "activeSlide";
                if (
                  index === currentIndex - 1 ||
                  (currentIndex === 0 && index === slides.length - 1)
                )
                  position = "prevSlide";

                return (
                  <div className={`carousel-slide ${position}`} key={index}>
                    <img src={slide} alt={`Slide ${index + 1}`} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LearningSlide;

import React, { useState, useRef, useEffect } from "react";
import "./LearningSlide.css";
import { MdKeyboardArrowRight } from "react-icons/md";
import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination, EffectCoverflow } from "swiper";
import { Pagination, Autoplay, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

const LearningSlide = () => {
  const slides = [
    "https://via.placeholder.com/400x300?text=Slide+1",
    "https://via.placeholder.com/400x300?text=Slide+2",
    "https://via.placeholder.com/400x300?text=Slide+3",
    "https://via.placeholder.com/400x300?text=Slide+4",
    "https://via.placeholder.com/400x300?text=Slide+5",
  ];

  useEffect(() => {
    const handleResize = () => {
      const swiper = document.querySelector(".swiper").swiper;
      if (window.innerWidth < 501) swiper.params.slidesPerView = 1;
      if (window.innerWidth > 501 && window.innerWidth < 724)
        swiper.params.slidesPerView = 2;
      if (window.innerWidth > 724) swiper.params.slidesPerView = 2.3;
      swiper.update();
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);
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
          <div id="carouselContainer" className="swiper-container">
            <Swiper
              grabCursor={true}
              centeredSlides={true}
              slidesPerView={2.3}
              loop={true}
              spaceBetween={30}
              effect={"coverflow"}
              autoplay={true}
              coverflowEffect={{
                rotate: 0,
                depth: 700,
                slideShadows: false,
              }}
              // pagination={{ clickable: true }}
              modules={[Autoplay, Pagination, EffectCoverflow]}
            >
              {slides.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="swiper-slide">
                    <div className="ImgHolder">
                      <img
                        src={item?.photo}
                        alt={item?.studentName}
                        loading="lazy"
                      />
                    </div>
                    <div className="ContentHolder">
                      <h3>{item?.studentName}</h3>
                      <p>{item?.message}</p>
                    </div>
                    <p className="bio">{item?.exam}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </>
  );
};

export default LearningSlide;

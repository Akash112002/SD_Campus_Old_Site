import React from "react";
import "./Banner.css";
import "slick-carousel/slick/slick.css";
import Slider from "react-slick";
import banner from "../../../assets/banner.png";

const Banner = () => {
  const settings = {
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <>
      <div>
        <Slider {...settings}>
          <div className="banner">
            <img src={banner} alt="banner" />
          </div>
          <div className="banner">
            <img src={banner} alt="banner" />
          </div>
          <div className="banner">
            <img src={banner} alt="banner" />
          </div>
          <div className="banner">
            <img src={banner} alt="banner" />
          </div>
        </Slider>
      </div>
    </>
  );
};

export default Banner;

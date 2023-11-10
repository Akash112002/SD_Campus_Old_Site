import React from "react";
import "./Banner.css";
import "slick-carousel/slick/slick.css";
import Slider from "react-slick";
import banner from "../../../assets/banner.png";

const Banner = ({ banner }) => {
  const settings = {
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };


  // console.log('banner', banner)
  return (
    <>
      <div>
        <Slider {...settings}>

          {banner?.map((item, index) => {
            return <div className="banner" key={index}>
              <img src={item?.url} alt={item?.title} />
            </div>
          })}
        </Slider>
      </div>
    </>
  );
};

export default Banner;

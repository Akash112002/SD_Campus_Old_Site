import React from "react";
import "./Banner.css";
import "slick-carousel/slick/slick.css";
import Slider from "react-slick";
import { FaAngleRight } from "react-icons/fa6";
import { FaAngleLeft } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Banner = ({ banner }) => {
  const settings = {
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    // arrows: true,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
  };

  // console.log('banner', banner)
  return (
    <>
      <div>
        <Slider {...settings}>
          {banner?.map((item, index) => {
            return (
              <div className="banner" key={index}>
                {item.link === "batch" ? (
                  // navigate(
                  //   `/${item?.category?.slug !== ""
                  //     ? item?.category?.slug
                  //     : "category"
                  //   }/${item?.batchSlug !== ""
                  //     ? item?.batchSlug
                  //     : "batch-name"
                  //   }`,
                  //   {
                  //     state: {
                  //       id: item?.id,
                  //     },
                  //   }
                  // );
                  <a href="#">
                    {" "}
                    <img src={item?.url} alt={item?.title} />
                  </a>
                ) : (
                  <a href="#">
                    {" "}
                    <img src={item?.url} alt={item?.title} />
                  </a>
                )}
              </div>
            );
          })}
        </Slider>
      </div>
    </>
  );
};

const CustomPrevArrow = (props) => {
  return (
    <div className="custom-prev-arrow" onClick={props.onClick}>
      {/* Your custom left arrow icon or content */}
      <span className="left_arrow">
        <FaAngleLeft />
      </span>
    </div>
  );
};

const CustomNextArrow = (props) => {
  return (
    <div className="custom-next-arrow" onClick={props.onClick}>
      {/* Your custom right arrow icon or content */}
      <span className="right_arrow">
        <FaAngleRight />
      </span>
    </div>
  );
};

export default Banner;

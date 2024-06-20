import React, { useContext, useEffect, useState } from "react";
import "./BookBox.css";
import { pink } from "@mui/material/colors";
import Checkbox from "@mui/material/Checkbox";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import Favorite from "@mui/icons-material/Favorite";
import { AiFillStar } from "react-icons/ai";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import bookImg from "../../assets/book.png";

const BookBox = () => {
  const book_detais = [
    {
      img: bookImg,
      title: "Dsssb Tgt Samajik Vigyan All In One (Hindi Medium)",
      tag: "DSSB",
      realPrice: "4,999",
      discountPrice: "3,299",
      discount: "40",
      rating: "5.0",
    },
    {
      img: bookImg,
      title: "Dsssb Tgt Samajik Vigyan All In One (Hindi Medium)",
      tag: "DSSB",
      realPrice: "4,999",
      discountPrice: "3,299",
      discount: "40",
      rating: "5.0",
    },
    {
      img: bookImg,
      title: "Dsssb Tgt Samajik Vigyan All In One (Hindi Medium)",
      tag: "DSSB",
      realPrice: "4,999",
      discountPrice: "3,299",
      discount: "40",
      rating: "5.0",
    },
  ];

  return (
    <>
      <div className="books_wrapper" data-aos="fade-right">
        {book_detais.map((item, index) => (
          <div key={index}>
            <div
              //   key={index + 1}
              className="book_box"
              //   style={{
              //     translate: `${size}px 0px`,
              //     transition: "all 1s",
              //   }}
            >
              <Checkbox
                icon={<FavoriteBorder />}
                checkedIcon={<Favorite />}
                className="fav_icon"
                sx={{
                  "&.Mui-checked": {
                    color: pink[600],
                    cursor: "pointer",
                  },
                }}
              />

              <div className="book_img__box">
                <img src={item.img} alt="bookimg" />
              </div>

              <div className="books_details">
                <div style={{ textDecoration: "none" }}>
                  <p className="book_title">
                    {item?.title.length > 25
                      ? item?.title.slice(0, 25)
                      : item?.title}
                    ...
                  </p>
                  <p className="book-tag">{item.tag}</p>
                  <div className="price_details">
                    <p>
                      ₹{item.discountPrice}
                      &nbsp;
                      <span className="disount_percentage">
                        ({item.discount}% OFF)
                      </span>
                    </p>
                    <p>
                      <span
                        style={{
                          color: "#626262",
                          fontWeight: "500",
                          fontSize: "14px",
                        }}
                      >
                        M.R.P.: <del> ₹{item.realPrice}</del>
                      </span>
                    </p>
                    <span className="rating">
                      <AiFillStar />

                      {item.rating}
                    </span>
                    {/* {item?.badge} */}
                    <span
                      className="trending"
                      style={{
                        backgroundColor: "var(--secondaryColor)",
                      }}
                    >
                      <p>BADGE</p>
                    </span>
                  </div>
                </div>
                <div className="book_box_btns">
                  <button className="book_box_addtocart">
                    <HiOutlineShoppingBag size={16} />
                    Add To Cart
                  </button>
                  <button className="book_box_buynow">Buy Now</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default BookBox;

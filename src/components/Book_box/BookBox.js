import React, { useContext, useEffect, useState } from "react";
import "./BookBox.css";
import { pink } from "@mui/material/colors";
import Checkbox from "@mui/material/Checkbox";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import Favorite from "@mui/icons-material/Favorite";
import { AiFillStar } from "react-icons/ai";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import bookImg from "../../assets/book.png";
import { CircularProgress } from "@mui/material";

const BookBox = ({ ebooks }) => {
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
  const [loading, setLoading] = useState(true)
  console.log(ebooks)
  useEffect(() => {
    if (ebooks) {
      setLoading(false)
    }
  }, [ebooks])
  return (
    <>
      <div className="books_wrapper" data-aos="fade-right">
        {loading ? (
          <div
            style={{
              height: "70vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
            }}
          >
            <CircularProgress />
          </div>
        ) : ebooks?.ebooks?.length > 0 ? (ebooks?.ebooks?.map((item, index) => (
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
                <img src={item?.banner} alt="bookimg" />
              </div>

              <div className="books_details">
                <div style={{ textDecoration: "none" }}>
                  <p className="book_title">
                    {item?.title.length > 25
                      ? item?.title.slice(0, 25)
                      : item?.title}
                    ...
                  </p>
                  {/* <p className="book-tag">{item.tag}</p> */}
                  <p className="book-tag">Study</p>
                  <div className="price_details">
                    <p>
                      ₹{item?.salePrice}
                      &nbsp;
                      <span className="disount_percentage">
                        (
                        {(
                          100 -
                          (item?.salePrice / item?.regularPrice) * 100
                        ).toFixed(0)}
                        % OFF)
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
                        M.R.P.: <del> ₹{item?.regularPrice}</del>
                      </span>
                    </p>
                    <span className="rating">
                      <AiFillStar />

                      {item?.averageRating}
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
        ))) : 'No EBooks'}
      </div>
    </>
  );
};

export default BookBox;

import React, { useEffect, useState } from "react";
import "./E_Book_Box.css";
import ebookImg from "../../assets/ebook.png";
import eyeBtn from "../../assets/eyebtn.png";
import { PiLightbulbFilamentBold } from "react-icons/pi";
import { RiBook2Line } from "react-icons/ri";
import { MdOutlineStar } from "react-icons/md";
import { IoMdCheckmarkCircle } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { CircularProgress } from "@mui/material";

const E_Book_Box = ({ from, ebooks }) => {
  const navigate = useNavigate();

  //loader
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (ebooks) {
      setLoading(false)
    }
  }, [ebooks])

  return (
    <>
      <div className="ebook_box_wrapper">
        <div className="ebook_box_container">
          {loading ? <div style={{ height: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}><CircularProgress /></div> : ebooks?.ebooks?.map((item, index) => (
            <div className="e-book-box" key={index}>
              {" "}
              <div className="ebook_box_upper">
                <img src={item?.banner} alt="ebookimg" />
                <img src={eyeBtn} alt="eyebtn" className="eye-btn" />
              </div>
              <div className="ebook_box_mid">
                <h2>{item?.title}</h2>
                <div className="book-tags">
                  <div>
                    {" "}
                    <p>{item?.language == 'hi' ? 'Hindi' : item?.language == 'en' ? 'English' : 'Hindi/English'}</p>
                    <p>
                      <RiBook2Line />
                      {item?.chapterCount} Chapter
                    </p>
                  </div>

                  <div className="book-keys">
                    {item?.keyFeatures?.length > 0 && item?.keyFeatures?.map((feature, index) => {
                      return (<p key={index}>
                        <PiLightbulbFilamentBold />
                        <span>{feature}</span>
                      </p>)
                    })}


                  </div>

                  {from !== "myebook" && (
                    <div className="price-discount">
                      <div className="ebook-rating">
                        <div>
                          {" "}
                          {item?.averageRating} <MdOutlineStar /> |
                        </div>
                        <div>
                          1000 <IoMdCheckmarkCircle />
                        </div>
                      </div>
                      <div className="price-dis-lower">
                        <p>
                          ₹ {item?.salePrice}{" "}
                          <span>
                            <del> ₹ {item?.regularPrice}</del>
                          </span>
                        </p>
                        <p>({((100 - ((item?.salePrice / item?.regularPrice) * 100))).toFixed(0)}% OFF)</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <p style={{ border: "1px solid #dfdfdf" }}></p>
              {from !== "myebook" ? (
                <div className="ebook_box_lower">
                  <div className="ebook-btns">
                    <button
                      onClick={() => navigate(`/ebook-details/${item?.slug}`)}
                      className="explore_now"
                    >
                      EXPLORE
                    </button>
                    <button className="buy_now">BUY NOW</button>
                  </div>
                </div>
              ) : (
                <div className="myebook-btn">
                  <button onClick={() => navigate("/ebook-content")}>
                    Read Now
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default E_Book_Box;

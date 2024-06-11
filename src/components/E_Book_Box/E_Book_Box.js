import React from "react";
import "./E_Book_Box.css";
import ebookImg from "../../assets/ebook.png";
import eyeBtn from "../../assets/eyebtn.png";
import { PiLightbulbFilamentBold } from "react-icons/pi";
import { RiBook2Line } from "react-icons/ri";
import { MdOutlineStar } from "react-icons/md";
import { IoMdCheckmarkCircle } from "react-icons/io";
import { useNavigate } from "react-router-dom";

const E_Book_Box = ({ from }) => {
  const navigate = useNavigate();

  const ebook_details = [
    {
      title:
        "SSC CHSL Combined Higher Secondary Level Examination Online Exam Guide: Ebook",
      lang: "English",
      chapter: "15",
      rating: "4.5",
      realPrice: "1999",
      discountedPrice: "1000",
      discount: "15",
    },
    {
      title:
        "SSC CHSL Combined Higher Secondary Level Examination Online Exam Guide: Ebook",
      lang: "English",
      chapter: "15",
      rating: "4.5",
      realPrice: "1999",
      discountedPrice: "1000",
      discount: "15",
    },
    {
      title:
        "SSC CHSL Combined Higher Secondary Level Examination Online Exam Guide: Ebook",
      lang: "English",
      chapter: "15",
      rating: "4.5",
      realPrice: "1999",
      discountedPrice: "1000",
      discount: "15",
    },
    {
      title:
        "SSC CHSL Combined Higher Secondary Level Examination Online Exam Guide: Ebook",
      lang: "English",
      chapter: "15",
      rating: "4.5",
      realPrice: "1999",
      discountedPrice: "1000",
      discount: "15",
    },
    {
      title:
        "SSC CHSL Combined Higher Secondary Level Examination Online Exam Guide: Ebook",
      lang: "English",
      chapter: "15",
      rating: "4.5",
      realPrice: "1999",
      discountedPrice: "1000",
      discount: "15",
    },
  ];

  return (
    <>
      <div className="ebook_box_wrapper">
        <div className="ebook_box_container">
          {ebook_details.map((item, index) => (
            <div className="e-book-box" key={index}>
              {" "}
              <div className="ebook_box_upper">
                <img src={ebookImg} alt="ebookimg" />
                <img src={eyeBtn} alt="eyebtn" className="eye-btn" />
              </div>
              <div className="ebook_box_mid">
                <h2>{item.title}</h2>
                <div className="book-tags">
                  <div>
                    {" "}
                    <p>{item.lang}</p>
                    <p>
                      <RiBook2Line />
                      {item.chapter} Chapter
                    </p>
                  </div>

                  <div className="book-keys">
                    <p>
                      <PiLightbulbFilamentBold />
                      <span>learning from anywhere, at any time</span>
                    </p>
                    <p>
                      {" "}
                      <PiLightbulbFilamentBold />
                      <span>
                        cost-effective alternative to traditional E-Book
                      </span>
                    </p>
                    <p>
                      {" "}
                      <PiLightbulbFilamentBold />
                      <span>personalized learning experiences</span>
                    </p>
                  </div>

                  {from !== "myebook" && (
                    <div className="price-discount">
                      <div className="ebook-rating">
                        <div>
                          {" "}
                          {item.rating} <MdOutlineStar /> |
                        </div>
                        <div>
                          1000 <IoMdCheckmarkCircle />
                        </div>
                      </div>
                      <div className="price-dis-lower">
                        <p>
                          ₹ 1000{" "}
                          <span>
                            <del> ₹ 2000</del>
                          </span>
                        </p>
                        <p>(15% OFF)</p>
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
                      onClick={() => navigate("/ebook-details")}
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

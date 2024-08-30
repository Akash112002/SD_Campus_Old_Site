import React from "react";
import "./Testimonials.css";
import testi from "../../../../assets/campaign-2/testi.png";
import upper from "../../../../assets/campaign-2/upper.png";
import lower from "../../../../assets/campaign-2/lower.png";
import Wrapper from "../../../../components/Wrapper/Wrapper";
import { FaHeart } from "react-icons/fa";
import userImg from "../../../../assets/campaign-2/user.png";
import { IoStarSharp } from "react-icons/io5";

const Testimonials = () => {
  const testiDetails = [
    {
      comment:
        "SD Campus transformed my approach to the BPSC exam. The faculty's  guidance, comprehensive study material, and regular mock tests were pivotal in my success. The personalized study plan kept me motivated and focused throughout my preparation. I couldn't have asked for a better learning experience!",
      username: "Ravi Sharma",
    },
    {
      comment:
        "SD Campus transformed my approach to the BPSC exam. The faculty's  guidance, comprehensive study material, and regular mock tests were pivotal in my success. The personalized study plan kept me motivated and focused throughout my preparation. I couldn't have asked for a better learning experience!",
      username: "Akash Pandey",
    },
    {
      comment:
        "SD Campus transformed my approach to the BPSC exam. The faculty's  guidance, comprehensive study material, and regular mock tests were pivotal in my success. The personalized study plan kept me motivated and focused throughout my preparation. I couldn't have asked for a better learning experience!",
      username: "Abhishek Yadav",
    },
  ];

  return (
    <>
      <div className="camp-testi-wrapper">
        <Wrapper>
          <div className="camp-testi-container">
            {testiDetails.map((item, index) => (
              <div className="camp-testi-box" key={index}>
                <div className="camp-testi-left">
                  <div className="testi-quote">
                    <img className="upper-quote" src={upper} alt="upper" />
                    <img className="lower-quote" src={lower} alt="lower" />
                  </div>
                  <div className="camp-testi-left-upper">
                    {" "}
                    <p className="testi-text"> ─── TESTIMONIALS</p>
                    <h1>
                      Student Success <FaHeart className="heart-icon" />{" "}
                      <span style={{ color: "var(--campSecondary)" }}>
                        {" "}
                        Stories
                      </span>
                    </h1>
                    <p className="testi-descrip">{item.comment}</p>
                  </div>

                  <div className="camp-testi-left-lower">
                    <img src={userImg} alt="user" />

                    <div>
                      <h2>{item.username}</h2>
                      <div>
                        <IoStarSharp className="testi-star-icon" />
                        <IoStarSharp className="testi-star-icon" />
                        <IoStarSharp className="testi-star-icon" />
                        <IoStarSharp className="testi-star-icon" />
                        <IoStarSharp className="testi-star-icon" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="camp-testi-right">
                  <img src={testi} alt="img" />
                </div>
              </div>
            ))}
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default Testimonials;

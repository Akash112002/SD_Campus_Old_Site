import React from "react";
import "./Header.css";
import img1 from "../../../../assets/campaign-2/1.png";
import img2 from "../../../../assets/campaign-2/2.png";
import img3 from "../../../../assets/campaign-2/3.png";
import img4 from "../../../../assets/campaign-2/4.png";
import Wrapper from "../../../../components/Wrapper/Wrapper";
import teachers from "../../../../assets/campaign-2/group.png";

const Header = () => {
  return (
    <>
      <div className="header-wrapper">
        <Wrapper>
          <div className="header-container">
            <div className="camp-header-left">
              <div className="camp-header-left-upper">
                {" "}
                <p className="successs">
                  <span style={{ color: "var(--campSecondary)" }}>───</span>{" "}
                  #SuccesForFuture
                </p>
                <h1>
                  Step into{" "}
                  <span style={{ color: "var(--campSecondary)" }}>
                    Bihar Civil Services
                  </span>{" "}
                  with SD Campus by Your Side!
                </h1>
              </div>

              <div className="header-facilities-container">
                <div className="header-facilities">
                  {" "}
                  <div>
                    <span>
                      {" "}
                      <img src={img1} alt="icon" />
                    </span>

                    <p>In-Depth Syllabus Coverage</p>
                  </div>
                  <div>
                    <span>
                      {" "}
                      <img src={img2} alt="icon" />
                    </span>
                    <p>Expert-Led Classes</p>
                  </div>
                  <div>
                    <span>
                      {" "}
                      <img src={img3} alt="icon" />
                    </span>
                    <p>Latest Exam Pattern Focus</p>
                  </div>
                  <div>
                    <span>
                      {" "}
                      <img src={img4} alt="icon" />
                    </span>
                    <p>Test Performance Analysis</p>
                  </div>
                </div>{" "}
                <img src={teachers} alt="teachers" className="group-laptop " />
              </div>
            </div>
            <div className="camp-header-right">
              <div className="header-form-box">
                <h1>Start Your Preparations Early!</h1>

                <div className="form-inputs">
                  <input
                    type="text"
                    placeholder="Enter Full Name Here*"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Enter Your Mobile No.*"
                    required
                  />
                  <select required>
                    <option value="" disabled selected>
                      Select Class*
                    </option>
                    <option value="class1">Class 1</option>
                    <option value="class2">Class 2</option>
                    <option value="class3">Class 3</option>
                  </select>
                  <input type="text" placeholder="State*" required />
                </div>
                <button>Submit</button>
                <p>*30 Seat Remaning Only*</p>
              </div>
            </div>
          </div>
          <img src={teachers} alt="teachers" className=" group-phone " />
        </Wrapper>
      </div>
    </>
  );
};

export default Header;

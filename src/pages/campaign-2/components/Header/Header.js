import React from "react";
import "./Header.css";
import Wrapper from "../../../../components/Wrapper/Wrapper";
import teachers from "../../../../assets/campaign-2/group.png";

const Header = ({ data }) => {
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
                  {data?.simpleText1}{" "}
                  <span style={{ color: "var(--campSecondary)" }}>
                    {data?.colorText}
                  </span>{" "}
                  {data?.simpleText2}
                </h1>
              </div>

              <div className="header-facilities-container">
                {}
                <div className="header-facilities">
                  {" "}
                  <div>
                    <span>
                      {" "}
                      <img src={data?.img1} alt="icon" />
                    </span>

                    <p>{data?.text1}</p>
                  </div>
                  <div>
                    <span>
                      {" "}
                      <img src={data?.img2} alt="icon" />
                    </span>
                    <p>{data?.text2}</p>
                  </div>
                  <div>
                    <span>
                      {" "}
                      <img src={data?.img3} alt="icon" />
                    </span>
                    <p>{data?.text3}</p>
                  </div>
                  <div>
                    <span>
                      {" "}
                      <img src={data?.img4} alt="icon" />
                    </span>
                    <p>{data?.text4}</p>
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

import React from "react";
import "./Shishak.css";
import banner from "../../../assets/shishakBanner.png";
import batchPoster from "../../../assets/batchPoster.png";
import { MdOutlineMapsUgc } from "react-icons/md";
import { IoMdAlarm } from "react-icons/io";
import { MdOutlineWorkspacePremium } from "react-icons/md";
import step1 from "../../../assets/step1.png";
import step2 from "../../../assets/step2.png";
import step3 from "../../../assets/step3.png";
import arrowIcon from "../../../assets/shishakArrow.png";
import Wrapper from "../../../components/Wrapper/Wrapper";
import referCoin from "../../../assets/refercoin.png";
import { GoGift } from "react-icons/go";
import { MdContentCopy } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { IoShareSocialOutline } from "react-icons/io5";
import Faq from "../../courses/asked_Ques/Faq";

const Shishak = () => {
  return (
    <>
      <div className="shishak_wrapper">
        <div className="shishak_container">
          <div className="shishak_banner">
            <img src={banner} alt="banner" />
          </div>

          <div className="shishak_subs_section">
            <div className="shishak_subs_container">
              <div className="shishak_subs_upper">
                {" "}
                <h1>!! Your Apna Shikshak is just one click away !!</h1>
                <p>
                  Connect live with your Shikshak mentor for a comprehensive
                  handholding experience.
                </p>
              </div>

              <div className="shishak_subs_lower">
                <div className="lower_facilities">
                  <div>
                    <div className="facility_icon_container">
                      {" "}
                      <MdOutlineMapsUgc />
                    </div>
                  </div>
                  <div>
                    <div className="facility_icon_container">
                      <IoMdAlarm />
                    </div>
                  </div>
                  <div>
                    <div className="facility_icon_container">
                      {" "}
                      <MdOutlineWorkspacePremium />
                    </div>
                  </div>
                </div>

                <button>SUBSCRIBE NOW</button>
                <p></p>
              </div>
            </div>
          </div>

          <div className="how_works">
            <div></div>
            <img src="" alt="" className="shishak_arrow" />
            <div></div>
            <img src="" alt="" className="shishak_arrow" />
            <div></div>
          </div>

          <section className="top_educators">
            <Wrapper>{/* <TopEducators /> */}</Wrapper>
          </section>

          <div className="shishak_refer_earn"></div>

          <div className="shishak_faq">{/* <Faq /> */}</div>

          <div className="subscription_lower"></div>
        </div>
      </div>
    </>
  );
};

export default Shishak;

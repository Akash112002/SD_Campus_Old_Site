import React from "react";
import "./Cookle.css";
import Wrapper from "../Wrapper/Wrapper";
import { MdOutlineCookie } from "react-icons/md";


const Cookie = () => {
  return (
    <>
      <div className="cookie_wrapper">
        <Wrapper>
          <div className="cookie_container">
            <MdOutlineCookie size={20} className="cookie_icon" />
            <p>
              We care about your data, and we will only use cookies to improve
              your experience. By using this website, you accept our .
            </p>

            <div className="cookie_btn">
              <button>Accept</button>
              <button>Reject</button>
            </div>
          </div>
        </Wrapper>{" "}
      </div>
    </>
  );
};

export default Cookie;

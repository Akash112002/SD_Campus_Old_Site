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
            <MdOutlineCookie size={20} />
            <p>
              We care about your data, and we will only use cookies to improve
              your experience. By using this website, you accept our .
            </p>
            <button>Accept</button>
          </div>
        </Wrapper>{" "}
      </div>
    </>
  );
};

export default Cookie;

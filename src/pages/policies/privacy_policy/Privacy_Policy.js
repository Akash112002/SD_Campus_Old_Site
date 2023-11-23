import React from "react";
import "./Privacy_Policy.css";
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";
import Wrapper from "../../../components/Wrapper/Wrapper";

const Privacy_Policy = () => {
  return (
    <>
      <Navbar />
      <div className="privacy_policy">
        <Wrapper>
          <div className="privacy_policy_wrapper">
            <h1>PRIVACY POLICY</h1>
          </div>
        </Wrapper>
      </div>
      <Footer />
    </>
  );
};

export default Privacy_Policy;

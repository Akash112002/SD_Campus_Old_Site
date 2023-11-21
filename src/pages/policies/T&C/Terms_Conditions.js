import React from "react";
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";
import Wrapper from "../../../components/Wrapper/Wrapper";

const Terms_Conditions = () => {
  return (
    <>
      <Navbar />
      <div className="terms_condition">
        <Wrapper>
          <div className="terms_condition_wrapper">
            <h1>TERMS & CONDITIONS</h1>
          </div>
        </Wrapper>
      </div>
      <Footer />
    </>
  );
};

export default Terms_Conditions;

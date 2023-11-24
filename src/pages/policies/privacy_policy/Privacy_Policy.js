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
            <div className="privacy_policy_header">
              <h1>SD CAMPUS PRIVACY POLICY</h1>
              <p>
                Please read the following Privacy policy of the services made
                available on www.pw.live or the equivalent PW Mobile Application
                available on Google Play, ("PW App”/ “Website”). The PW App or
                Website on which the Services are availed may together be
                referred to for convenience as the “Platform”.
              </p>
              <p>
                Please ensure that this Privacy Policy is perused by You before
                availing any services from Us. This Privacy Policy shall be
                updated from time to time and to stay abreast with our methods
                of using Your information and protecting Your privacy, please
                keep reviewing this Policy.
              </p>
              <p>
                By viewing the PW Platform, you agree to be bound by the terms
                of this Privacy Policy.
              </p>
              <p>
                By using the PW Platform and/or by providing Your information,
                You consent to the collection and use of the information You
                disclose on our Website in accordance with this Privacy Policy,
                including but not limited to your consent for sharing your
                information as per this Privacy Policy. If we decide to change
                our Privacy Policy, We will post those changes on this page so
                that You are always aware of what information We collect, how We
                use it, and under what circumstances We disclose it. If You do
                not agree for the forgoing, please do not continue to use or
                access our Website.
              </p>
            </div>
            <div className="privacy_policy_collection">
              <h3></h3>
            </div>
            <div className="use_of_personal_info">
              <h3></h3>
            </div>
            <div className="sharing_of_personal_info">
              <h3></h3>
            </div>
            <div className="information_saftey">
              <h3></h3>
            </div>
            <div className="choice_otp_out">
              <h3></h3>
            </div>
          </div>
        </Wrapper>
      </div>
      <Footer />
    </>
  );
};

export default Privacy_Policy;

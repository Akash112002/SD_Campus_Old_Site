import React from "react";
import "./CenterDetail.css";
import Navbar from "../../../../components/Navbar/Navbar";
import Footer from "../../../../components/Footer/Footer";
import Wrapper from "../../../../components/Wrapper/Wrapper";
import CenterBox from "../../../../components/CenterBox/CenterBox";
import WhySD from "../../sdCampus/WhySD";
import TopEducators from "../../topEducators/TopEducators";
import VisitCenter from "./visit_center/VisitCenter";
import Result from "../../results/Result";
import Testimonial from "../../testimonial/Testimonial";

const CenterDetail = () => {
  return (
    <>
      <Navbar />
      <div className="center_detail_wrapper">
        <div className="center_details_header">
          <h1>SD Centers</h1>
          <p>
            Coaching Center is accommodating for students looking for one-to-one
            interactions and special instructions.
          </p>
        </div>
        <Wrapper>
          <div className="center_details_container">
            <div>
              <h1>SD Centres in Noida </h1>
              <CenterBox />
            </div>

            <div style={{ marginTop: "3rem" }}>
              <WhySD />
            </div>
          </div>

          <div className="about_center">
            <h1>About Coaching in Noida</h1>
            <h3>SD Campus Best  IIT-JEE, NEET Coaching Centre in Noida</h3>     
             
            <div className="about_descrip">
              <p>
                The SD Campus brings quality education closer to you in your
                city, Noida.  Noida offers all-around expert mentorship to IIT
                JEE and NEET aspirants in Noida at a minimal fee.
              </p>
              <p>
                {" "}
                Candidates aspiring to get top ranks in IIT JEE and NEET can
                enrol in the Foundation course right from 9th class onward to
                stay ahead in their preparation under the guidance of India's
                top faculty.
              </p>
              <p>
                The classrooms are equipped with advanced infrastructure to
                facilitate quality learning and offer subject-focused
                interactive education programs at one of the lowest fees
                in Noida.{" "}
              </p>
              <p>
                {" "}
                SD Campus Home Tuition Centre Noida for Foundation, IIT-JEE and
                NEET  SD Campus is all set to revolutionise home tuition through
                its one-of-a-kind home tuition centres across the country.
                Physics Wallah Home Tuition Centre of Noida facilitates
                PW-certified dedicated teachers who will visit your home to
                impart personalised learning to students.
              </p>
              <p>
                The classrooms are equipped with advanced infrastructure to
                facilitate quality learning and offer subject-focused
                interactive education programs at one of the lowest fees
                in Noida.  
              </p>
            </div>
          </div>

          <div>
            <TopEducators />
          </div>

          <div>
            <VisitCenter />
          </div>

          <div>
            <Result />
          </div>

          <div>
            <Testimonial />
          </div>
        </Wrapper>
      </div>
      <Footer />
    </>
  );
};

export default CenterDetail;

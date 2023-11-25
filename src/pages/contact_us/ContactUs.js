import React from "react";
import "./Contact.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Wrapper from "../../components/Wrapper/Wrapper";

const ContactUs = () => {
  return (
    <>
      <Navbar />
      <div className="contant_us">
        <Wrapper>
          {" "}
          <div className="contact_us_wrapper">
            <div className="contact_us_header">
              <h1>CONTACT US</h1>
              <p>
                This is the official page of SD Campus, where you can share all
                your queries, feedback, complaints, or any concern you may have
                about our centers, courses, and programs.
              </p>

              <p>
                SD Campus, India's leading student-oriented Edtech organization,
                is here to help all the students to solve their grievances.the
                place where unshakeable dedication and academic achievement
                collide! Founded with the goal of revolutionising the
                educational experience, we are proud of our outstanding faculty
                and innovative approach to content that equips students to
                succeed in any exam. We're here to help you. We aim to solve all
                the queries within 7 days. You can call on Physics Wallah's
                official Contact No.
                <b>+91 7428394519</b>, 24 x 7. If the phone is busy, we're
                resolving someone else's queries. We request you to contact us
                again after 15 minutes so that we can address your query or
                concern you may have regarding lectures or course material. You
                may notify us in the "contact us" section only. Your suggestions
                will help us improve and give you and all the children a bright
                future.
              </p>
              <p>
                In Case of any grievance, don't hesitate to get in touch with us
                on Physics Wallah's official contact number <b>7428394519</b>.
                Or you can write to us at <b>contact@sdempire.co.in</b> .
              </p>
            </div>

            <span style={{ border: "2px solid grey", width: "100%" }}></span>
          </div>
        </Wrapper>
      </div>
      <Footer />
    </>
  );
};

export default ContactUs;

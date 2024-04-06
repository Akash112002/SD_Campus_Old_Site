import React, { useState } from "react";
import "./Home.css";
import banner from "../../../assets/after-login-banner.png";
import AfterLoginTabs from "../../../pages/after_login/LoginTabs";
import Wrapper from "../../../components/Wrapper/Wrapper";
import todayClasses from "../../../assets/todayclasses.png";
import TopEducators from "../../../pages/home/topEducators/TopEducators";

const Home = ({ from }) => {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribeClick = (subscribeLink) => () => {
    console.log(subscribeLink);
    if (!subscribed) {
      // Perform any additional actions if needed when the user subscribes
      setSubscribed(true);
    }
    window.open(subscribeLink, "_blank");
  };



  return (
    <>
      <div className="after_login_home">
        <div className="after_login_banner">
          <img src={banner} alt="imgBanner" />
        </div>

        <div
          className="after_login_lower_container"
          style={{ padding: "10px" }}
        >
          {" "}
          <h1>Popular Courses</h1>
          <AfterLoginTabs from={from} />
        </div>

        <section className="top_educators">
          <Wrapper>
            <TopEducators />
          </Wrapper>
        </section>
      </div>
    </>
  );
};

export default Home;

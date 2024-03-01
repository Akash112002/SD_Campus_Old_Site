import React from "react";
import banner from "../../../assets/after-login-banner.png";
import AfterLoginTabs from "../../../pages/after_login/LoginTabs";
import Wrapper from "../../../components/Wrapper/Wrapper";
import TopEducators from "../../../pages/home/topEducators/TopEducators";

const Home = () => {
  return (
    <>
      <div>
        <div className="after_login_banner">
          <img src={banner} alt="imgBanner" />
        </div>

        <div
          className="after_login_lower_container"
          style={{ padding: "20px" }}
        >
          {" "}
          <h1>Popular Courses</h1>
          <AfterLoginTabs />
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

import React from "react";
import "./HomePage.css";
import banner from "../../assets/banner.png";
import Wrapper from "../../components/Wrapper/Wrapper";
import Explore from "./explore/Explore";

const HomePage = () => {
  return (
    <>
      <section className="hero_section">
        <img src={banner} alt="banner" />
      </section>

      <section className="explore_learning">
        <Wrapper>
          <Explore />
        </Wrapper>
      </section>
    </>
  );
};

export default HomePage;

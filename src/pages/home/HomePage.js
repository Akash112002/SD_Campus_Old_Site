import React from "react";
import "./HomePage.css";
import banner from "../../assets/banner.png";
import Wrapper from "../../components/Wrapper/Wrapper";
import Explore from "./explore/Explore";
import TopCourses from "./top_courses/TopCourses";
import Banner from "./banner/Banner";

const HomePage = () => {
  return (
    <>
      <section className="hero_section">
        <Banner />
      </section>

      <section className="explore_learning">
        <Wrapper>
          <Explore />
        </Wrapper>
      </section>

      <section className="top_courses_study_material">
        <Wrapper>
          <TopCourses />
        </Wrapper>
      </section>
    </>
  );
};

export default HomePage;

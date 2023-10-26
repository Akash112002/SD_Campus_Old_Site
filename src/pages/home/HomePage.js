import React from "react";
import "./HomePage.css";
import banner from "../../assets/banner.png";
import Wrapper from "../../components/Wrapper/Wrapper";
import Explore from "./explore/Explore";
import TopCourses from "./top_courses/TopCourses";
import Banner from "./banner/Banner";
import image1 from "../../assets/image1.png";
import image2 from "../../assets/image2.png";
import TopEducators from "./topEducators/TopEducators";

const HomePage = () => {
  return (
    <>
      <section className="hero_section">
        <Banner />
      </section>

      <section className="explore_learning">
        <Wrapper>{/* <Explore /> */}</Wrapper>
      </section>

      <section className="top_courses_study_material">
        <Wrapper>
          <TopCourses />
        </Wrapper>
      </section>
      <section className="top_educators">
        <Wrapper>
          <TopEducators />
        </Wrapper>
      </section>
    </>
  );
};

export default HomePage;

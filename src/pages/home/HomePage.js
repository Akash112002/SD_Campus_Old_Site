import React from "react";
import "./HomePage.css";
import Wrapper from "../../components/Wrapper/Wrapper";
import Explore from "./explore/Explore";
import TopCourses from "./top_courses/TopCourses";
import Banner from "./banner/Banner";
import TopEducators from "./topEducators/TopEducators";
import WhySD from "./sdCampus/WhySD";
import PopularExams from "./popularExams/PopularExams";
import Love from "./love/Love";
import Testimonial from "./testimonial/Testimonial";
import Refer from "./refer/Refer";
import LearningJunction from "./learningJunction/LearningJunction";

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
      <section className="top_educators">
        <Wrapper>
          <TopEducators />
        </Wrapper>
      </section>
      <section className="why_sd_section">
        <Wrapper>
          <WhySD />
        </Wrapper>
      </section>
      <section className="popular_exams">
        <Wrapper>
          <PopularExams />
        </Wrapper>
      </section>
      <section className="our_students_parents_love">
        <Wrapper>
          <Love />
        </Wrapper>
      </section>
      <section className="testimonials_section">
        <Wrapper>
          <Testimonial />
        </Wrapper>
      </section>
      <section className="refer_section">
        <Wrapper>
          <Refer />
        </Wrapper>
      </section>
      <section className="learning_junction_section">
        <Wrapper>
          <LearningJunction />
        </Wrapper>
      </section>
    </>
  );
};

export default HomePage;

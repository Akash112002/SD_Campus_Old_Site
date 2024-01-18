import React, { useContext, useEffect, useState } from "react";
import "./HomePage.css";
import Wrapper from "../../components/Wrapper/Wrapper";
import Explore from "./discover/Discover";
import TopCourses from "./top_courses/TopCourses";
import Banner from "./banner/Banner";
import TopEducators from "./topEducators/TopEducators";
import WhySD from "./sdCampus/WhySD";
import PopularExams from "./popularExams/PopularExams";
import Love from "./love/Love";
import Testimonial from "./testimonial/Testimonial";
import Refer from "./refer/Refer";
import LearningJunction from "./learningJunction/LearningJunction";
import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import { CoursesData } from "../../context/courses/Courses";
import India_TopEducators from "../course_details/india_top_educators/India_TopEducators";
import { Toaster } from "react-hot-toast";
import Cookie from "../../components/Cookies/Cookie";
import NameModal from "../../components/NameModal/NameModal";
import StreamUpdate from "../../components/StreamModal/StreamUpdate";
import Centers from "./campus_centers/Centers";
import Result from "./results/Result";
import YT_Player from "../../components/YT_Player/YT_Player";

// import { CoursesData } from "../../context/courses/Courses";

const HomePage = () => {
  const [clicked, setClicked] = useState("All");
  // console.log('line22', selectedCategory)

  const {
    getCourses,
    courses,
    getAllCategory,
    category,
    getBanner,
    banner,
    selectedCategory,
    setSelectedCategory,
  } = useContext(CoursesData);

  const details = JSON.parse(localStorage.getItem("details"));
  const isNameAdded = details?.name;
  const isStreamAdded = details?.stream;

  const [updateName, setUpdateName] = useState(false);
  const [updateStream, setUpdateStream] = useState(false);
  useEffect(() => {
    setTimeout(() => {
      if (isNameAdded == "" || isNameAdded == "Name") {
        setUpdateName(true);
      }
    }, 3000);
    setTimeout(() => {
      if (isStreamAdded?.length == 0) {
        setUpdateStream(true);
      }
    }, 6000);
  }, []);
  useEffect(() => {
    setSelectedCategory("All");
    getCourses();
    getAllCategory();
    getBanner();
  }, []);

  // console.log(selectedCategory)
  return (
    <>
      <Navbar />
      <Toaster />
      <StreamUpdate
        updateStream={updateStream}
        setUpdateStream={setUpdateStream}
      />
      <NameModal updateName={updateName} setUpdateName={setUpdateName} />
      <section className="hero_section">
        <Banner banner={banner?.data} />
      </section>

      {/* <section className="explore_learning">
        <Wrapper>
          <Explore
            category={category?.data}
            setSelectedCategory={setSelectedCategory}
            setClicked={setClicked}
            title="Learning"
          />
        </Wrapper>
      </section> */}

      <section className="top_courses">
        <Wrapper>
          <TopCourses
            courses={courses?.data}
            category={category?.data}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            clicked={clicked}
            setClicked={setClicked}
          />
        </Wrapper>
      </section>
      <section className="top_educators">
        <Wrapper>
          <TopEducators from="Home Page" />
        </Wrapper>
      </section>
      <section className="why_sd_section">
        <Wrapper>
          <WhySD />
        </Wrapper>
      </section>
      {/* <section className="popular_exams">
        <Wrapper>
          <PopularExams title="Exams" />
        </Wrapper>
      </section> */}

      <section className="campus_center_section">
        <Wrapper>
          <Centers />
        </Wrapper>
      </section>

      <section className="our_students_parents_love">
        <Wrapper>
          <Love />
        </Wrapper>
      </section>

      <section className="results_section">
        <Wrapper>
          <Result />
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
      {/* <section className="learning_junction_section">
        <Wrapper>
          <LearningJunction />
        </Wrapper>
      </section> */}
      <Wrapper>
        {" "}
        {/* <YT_Player /> */}
      </Wrapper>

      <Cookie />
      <Footer />
    </>
  );
};

export default HomePage;

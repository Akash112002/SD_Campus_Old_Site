import React, { useContext } from "react";
import "./AboutUs.css";
import NavBar from "../NavBar/NavBar";
import SideBar from "../../../components/Sidebar/SideBar";
import { CoursesData } from "../../../context/courses/Courses";
import { HeadProvider, Title } from "react-head";

const AboutUs = () => {
  const { setSidebarExpanded, isSidebarExpanded } = useContext(CoursesData);

  return (
    <>
      <HeadProvider>
        <Title>About Us - SD Campus </Title>
      </HeadProvider>
      <NavBar width={isSidebarExpanded ? 250 : 93} />
      <div>
        {" "}
        <SideBar />
        <div
          className={
            isSidebarExpanded
              ? "after-login-mid open-sidebar"
              : "after-login-mid closed-sidebar"
          }
          style={{
            marginLeft: isSidebarExpanded ? "250px" : "95px",
          }}
        >
          <div className="aboutus_wrapper">
            <h1>ABOUT US</h1>

            <p data-aos="fade-left">
              Welcome to SD Empire – a hub dedicated to education, growth, and
              empowerment. Our ventures – SD Campus, SD School, SD Abroad, SD
              Media, SD Publication, SD Library, and SD Hostels – shape a
              brighter future. Join us in creating a global network of
              educational and creative endeavors, making a positive impact.
              Explore our offerings for competitive exam prep, nurturing
              education, studying abroad, inspiring content, knowledge-packed
              publications, resourceful library, and comfortable hostels. Our
              commitment to integrity, innovation, and inclusivity fosters
              continuous learning. Join our family – students, seekers,
              creatives – let's build a world where dreams come true. Embrace
              Empowerment, Education, Excellence with SD Empire.
            </p>
            <p data-aos="fade-left">
              SD Campus aims at providing quality content to every child for
              free. Live classes, video lectures, test series, lecturewise
              notes, topicwise assignment with best questions, dynamic exercise
              and much more. Almost 90% content on this App is for free and will
              always be.
            </p>

            <p data-aos="fade-left">
              The place where unshakeable dedication and academic achievement
              collide! Founded with the goal of revolutionising the educational
              experience, we are proud of our outstanding faculty and innovative
              approach to content that equips students to succeed in any exam.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutUs;

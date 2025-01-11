import React, { useContext } from "react";
import "./AboutUs.css";
import NavBar from "../NavBar/NavBar";
import SideBar from "../../../components/Sidebar/SideBar";
import { CoursesData } from "../../../context/courses/Courses";
import { HeadProvider, Title } from "react-head";
import banner from "../../../assets/aboutusBanner.png";
import JoinUs from "../../../components/Join_us/JoinUs";

const AboutUs = () => {
  const { setSidebarExpanded, isSidebarExpanded } = useContext(CoursesData);

  const advantages = [
    {
      title: " Batch Lectures & Notes from India ‘s best Educator",
      descrip:
        "The teaching faculty sd Campus is highly skilled and experienced. Their teaching methods emphasize conceptual clarity and practical problem-solving.",
    },
    {
      title: " Focused Content",
      descrip:
        "The platform provides well-structured and concise study material tailored for competitive exams, ensuring students focus on key concepts without getting overwhelmed.",
    },
    {
      title: "Engaging and Simplified Teaching",
      descrip:
        "SD Campus his team use simple language, humor, and relatable examples to explain complex topics, making learning enjoyable and effective.",
    },
    {
      title: "Variety of Resources",
      descrip:
        " The platform offers video lectures, live classes, doubt-solving sessions, test series, and study materials, covering all aspects of exam preparation.",
    },
    {
      title: "  Strong Community Support",
      descrip:
        "A large, active student community allows learners to share doubts, solutions, and tips, fostering collaborative learning.        ",
    },
    {
      title: "Regular Updates and Tests",
      descrip:
        " Regular assessments and updates keep students on track, helping them evaluate their performance and improve over time.",
    },
  ];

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
            <div className="aboutus-container">
              {" "}
              <div className="about-us-title">
                {" "}
                <h1>ABOUT US</h1>
              </div>
              <p style={{ border: "1px solid #efefef" }}></p>
              <div className="about-us-descrip">
                {" "}
                <p data-aos="fade-left">
                  Welcome to SD Empire – a hub dedicated to education, growth,
                  and empowerment. Our ventures – SD Campus, SD School, SD
                  Abroad, SD Media, SD Publication, SD Library, and SD Hostels –
                  shape a brighter future. Join us in creating a global network
                  of educational and creative endeavors, making a positive
                  impact. Explore our offerings for competitive exam prep,
                  nurturing education, studying abroad, inspiring content,
                  knowledge-packed publications, resourceful library, and
                  comfortable hostels. Our commitment to integrity, innovation,
                  and inclusivity fosters continuous learning. Join our family –
                  students, seekers, creatives – let's build a world where
                  dreams come true. Embrace Empowerment, Education, Excellence
                  with SD Empire.
                </p>
                <p data-aos="fade-left">
                  SD Campus aims at providing quality content to every child for
                  free. Live classes, video lectures, test series, lecturewise
                  notes, topicwise assignment with best questions, dynamic
                  exercise and much more. Almost 90% content on this App is for
                  free and will always be.
                </p>
                <p data-aos="fade-left">
                  The place where unshakeable dedication and academic
                  achievement collide! Founded with the goal of revolutionising
                  the educational experience, we are proud of our outstanding
                  faculty and innovative approach to content that equips
                  students to succeed in any exam.
                </p>
              </div>
            </div>
            <figure>
              <img src={banner} alt="banner" loading="lazy" />
            </figure>

            <div className="aboutus-container" style={{ marginTop: "1rem" }}>
              {" "}
              <div className="about-us-title">
                {" "}
                <h1>The Advantage of SD Campus </h1>
              </div>
              <p style={{ border: "1px solid #efefef" }}></p>
              <div className="about-us-descrip">
                {advantages.map((item, index) => (
                  <div key={index} className="inner-about-descrip">
                    <h2>
                      {item.title} : <span>{item.descrip}</span>
                    </h2>
                  </div>
                ))}
              </div>
            </div>
            <JoinUs />
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutUs;

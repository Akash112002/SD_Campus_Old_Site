import React, { useContext, useEffect } from "react";
import "./LearningJunction.css";
import poster1 from "../../../assets/poster1.png";
import { NavLink, useNavigate } from "react-router-dom";
import { CoursesData } from "../../../context/courses/Courses";

const LearningJunction = () => {
  const junction_details = [
    {
      title: "Up Police",
      img: poster1,
      description:
        "Lorem Ipsum is simply dummy  text of the printing and types etting industry.",
      button: "Read More ➜",
    },
    {
      title: "Railway",
      img: poster1,
      description:
        "Lorem Ipsum is simply dummy text of the printing and types etting industry.",
      button: "Read More ➜",
    },
    {
      title: "Up Police",
      img: poster1,
      description:
        "Lorem Ipsum is simply dummy  text of the printing and types etting industry.",
      button: "Read More ➜",
    },
    {
      title: "Railway",
      img: poster1,
      description:
        "Lorem Ipsum is simply dummy text of the printing and types etting industry.",
      button: "Read More ➜",
    },
  ];

  // const { getBlog, blog } = useContext(CoursesData);
  const navigate = useNavigate()
  useEffect(() => {
    // getBlog()
  }, [])
  return (
    <>
      <div className="junction_wrapper" data-aos="fade-right">
        <div className="heading">
          <h1>
            The Learning <span className="primary_color">Junction</span>
          </h1>
          <p>
            A student's go-to blog for the latest stories, discoveries, fun
            activities, exam tips, and more.
          </p>
        </div>
        <div className="learning_junction_container">
          {/* {blog?.data?.map((item, index) => ( */}
          {junction_details?.map((item, index) => (
            <div className="junction_box" key={index}>
              {/* <img src={junction_details[0]?.img} alt="" /> */}
              <img src={item.img} alt="" />
              {/* <h1>{item.title?.rendered}</h1> */}
              {/* <h1>{item.description}</h1> */}
              {/* <p>{item.description}</p> */}
              {/* <button className="read_more_btn" onClick={() => { navigate(`/blog/${item?.id}`) }}>Read More ➜</button> */}
              <button className="read_more_btn"  >Read More ➜</button>
            </div>
          ))}
        </div>
        <NavLink to="/blog" target="_blank">
          <button className="explore_more_btn">Explore More</button>
        </NavLink>
      </div>
    </>
  );
};

export default LearningJunction;

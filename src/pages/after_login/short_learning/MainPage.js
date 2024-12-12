import React, { useContext } from "react";
import "./MainPage.css";
import { IoEye } from "react-icons/io5";
import { IoMdHeartEmpty } from "react-icons/io";
import { IoMdHeart } from "react-icons/io";
import { FaRegComment } from "react-icons/fa";
import { PiShareFatLight } from "react-icons/pi";
import { MdOutlineBookmarkBorder } from "react-icons/md";
import { BsThreeDots } from "react-icons/bs";
import { CoursesData } from "../../../context/courses/Courses";
import poster1 from "../../../assets/short-learning/video1.png";
import logo from "../../../assets/short-learning/learnLogo.png";
import NavBar from "../NavBar/NavBar";
import SideBar from "../../../components/Sidebar/SideBar";
import { useNavigate } from "react-router-dom";

const MainPage = () => {
  const microLearning = [
    {
      poster: poster1,
      pp: logo,
      title: "SD Campus Offical",
      descrip: "🙏Happy Dhanteras💥💥",
    },
    {
      poster: poster1,
      pp: logo,
      title: "SD Campus Offical",
      descrip: "🙏Happy Dhanteras💥💥",
    },
    {
      poster: poster1,
      pp: logo,
      title: "SD Campus Offical",
      descrip: "🙏Happy Dhanteras💥💥",
    },
  ];

  const navigate = useNavigate();
  const { isSidebarExpanded } = useContext(CoursesData);

  return (
    <>
      <NavBar from="after-login" width={isSidebarExpanded ? 250 : 93} />
      <div>
        <SideBar />
        <div
          className={
            isSidebarExpanded
              ? "after-login-mid open-sidebar"
              : "after-login-mid closed-sidebar"
          }
          style={{ marginLeft: isSidebarExpanded ? "250px" : "100px" }}
        >
          <div className="main-wrapper">
            <div className="main-container">
              {microLearning.map((item, index) => (
                <div className="learning-box" key={index}>
                  <div className="learning-box-left">
                    <div className="learning-img-container">
                      {" "}
                      <img src={item.poster} alt="poster" />
                      <div className="black-shadow"></div>
                      <div className="learnig-descrip">
                        <div
                          onClick={() => {
                            navigate("/learning/learning-profile/6");
                          }}
                        >
                          {" "}
                          <img src={item.pp} />
                          <h2>{item.title}</h2>
                        </div>
                        <p>{item.descrip}</p>
                      </div>
                    </div>
                  </div>
                  <div className="learning-box-right">
                    <div>
                      {" "}
                      <IoEye className="micro-learning-icon" />
                      <p>Views</p>
                    </div>

                    <div>
                      {" "}
                      <IoMdHeartEmpty className="micro-learning-icon" />
                      <p>1.5K</p>
                    </div>

                    <div>
                      {" "}
                      <FaRegComment className="micro-learning-icon" />
                      <p>500</p>
                    </div>

                    <div>
                      {" "}
                      <PiShareFatLight className="micro-learning-icon" />
                      <p>Share</p>
                    </div>

                    <div
                      onClick={() => {
                        navigate("/learning/saved-post/10");
                      }}
                    >
                      {" "}
                      <MdOutlineBookmarkBorder className="micro-learning-icon" />
                      <p>Save</p>
                    </div>
                    <div>
                      {" "}
                      <BsThreeDots className="micro-learning-icon" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MainPage;

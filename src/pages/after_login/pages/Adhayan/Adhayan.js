import { useContext, useEffect } from "react";
import SideBar from "../../../../components/Sidebar/SideBar";
// import CourseDetails from "../../../course_details/CourseDetails"
import NavBar from "../../NavBar/NavBar";
import Course_Details from "../../course_details/Course_Details";
import MyCourses from "../../my_courses/MyCourses";
import { CoursesData } from "../../../../context/courses/Courses";
import CourseInfo from "../../course_info/CourseInfo";
import Home from "../../home/Home";
import { useNavigate } from "react-router-dom";

const Adhayayan = () => {
  const {
    setSidebarExpanded,
    isSidebarExpanded,
    getTodayClasses,
    todayClasses,
  } = useContext(CoursesData);

  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const navigate = useNavigate();
  useEffect(() => {
    if (isLoggedIn) {
      //Today Classes
      getTodayClasses();
    } else {
      navigate("/login");
    }
  }, []);

  return (
    <>
      <>
        <div className="after_login_wrapper">{/* <MyDrawer /> */}</div>
        <NavBar from="after-login" />

        {/* <MyCourses from='after-login' /> */}
        <div>
          {" "}
          <SideBar />
          <div
            className={
              isSidebarExpanded
                ? "after-login-mid open-sidebar"
                : "after-login-mid closed-sidebar"
            }
            style={{ marginLeft: isSidebarExpanded ? "270px" : "100px" }}
          >
            <Home todayClasses={todayClasses} from="after-login" />
          </div>
        </div>
      </>
    </>
  );
};
export default Adhayayan;

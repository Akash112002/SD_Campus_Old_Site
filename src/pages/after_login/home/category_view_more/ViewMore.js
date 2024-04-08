import { useContext, useEffect } from "react"
import SideBar from "../../../../components/Sidebar/SideBar"

import NavBar from "../../NavBar/NavBar"
import { CoursesData } from "../../../../context/courses/Courses"

import "./ViewMore.css";
import { useParams } from "react-router-dom";
import CourseExamBox from "../../../../components/Course_Exam_Box/Course_Exam_Box";


const ViewMore = () => {

  const { setSidebarExpanded, isSidebarExpanded, getCourses, courses
  } = useContext(CoursesData)

  const { slug } = useParams()

  useEffect(() => { getCourses(slug); }, [])
  console.log('Courses', courses);
  return (
    <>
      <div className="after_login_wrapper">{/* <MyDrawer /> */}</div>
      <NavBar from='after-login' />

      {/* <MyCourses from='after-login' /> */}
      <div>
        {" "}
        <SideBar />
        <div className="after-login-mid" style={{ marginLeft: isSidebarExpanded ? '270px' : '100px' }}><div className="view_more_wrapper">
          <h2 style={{ textAlign: 'center' }}>View All</h2>
          <CourseExamBox from='after-login' courses={courses?.data?.batches} />
        </div>
        </div>
      </div >
    </>
  );
};

export default ViewMore;

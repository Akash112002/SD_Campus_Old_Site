import { useContext } from "react"
import SideBar from "../../../../components/Sidebar/SideBar"
// import CourseDetails from "../../../course_details/CourseDetails"
import NavBar from "../../NavBar/NavBar"
import Course_Details from "../../course_details/Course_Details"
import MyCourses from "../../my_courses/MyCourses"
import { CoursesData } from "../../../../context/courses/Courses"
import CourseInfo from "../../course_info/CourseInfo"
import CourseDetails from "../../after_login_course_detail/CourseDetails"
import LiveLecture from "../../course_info/subjects/live_lectures/LiveLecture"


const LiveLectureAfterLogin = () => {

    const { setSidebarExpanded, isSidebarExpanded } = useContext(CoursesData)
    return (
        <>

            <>
                <div className="after_login_wrapper">{/* <MyDrawer /> */}</div>
                <NavBar from='after-login' />

                {/* <MyCourses from='after-login' /> */}
                <div>
                    {" "}
                    <SideBar />
                    {/* <div className={isSidebarExpanded ? "after-login-mid open-sidebar" : "after-login-mid closed-sidebar"} style={{ marginLeft: isSidebarExpanded ? '270px' : '100px' }}><CourseDetails from_after='after-login' /></div> */}
                    <div className={isSidebarExpanded ? "after-login-mid open-sidebar" : "after-login-mid closed-sidebar"} style={{ marginLeft: isSidebarExpanded ? '270px' : '100px' }}><LiveLecture from='after-login' /></div>
                </div>


            </>
        </>
    )
}
export default LiveLectureAfterLogin  
import { useContext, useEffect } from "react"
import SideBar from "../../../../components/Sidebar/SideBar"
// import CourseDetails from "../../../course_details/CourseDetails"
import NavBar from "../../NavBar/NavBar"
import Course_Details from "../../course_details/Course_Details"
import MyCourses from "../../my_courses/MyCourses"
import { CoursesData } from "../../../../context/courses/Courses"
import CourseInfo from "../../course_info/CourseInfo"
import Home from "../../home/Home"


const Adhayayan = () => {

    const { setSidebarExpanded, isSidebarExpanded, getTodayClasses, todayClasses } = useContext(CoursesData)

    useEffect(() => {

        //Today Classes
        getTodayClasses()
    }, [])

    // console.log('Today Classes', todayClasses)

    return (
        <>

            <>
                <div className="after_login_wrapper">{/* <MyDrawer /> */}</div>
                <NavBar from='after-login' />

                {/* <MyCourses from='after-login' /> */}
                <div>
                    {" "}
                    <SideBar />
                    <div className="after-login-mid" style={{ marginLeft: isSidebarExpanded ? '270px' : '100px' }}><Home todayClasses={todayClasses} from='after-login' /></div>
                </div>


            </>
        </>
    )
}
export default Adhayayan
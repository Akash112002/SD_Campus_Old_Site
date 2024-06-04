import { useContext, useEffect, useState } from "react"
import SideBar from "../../../../components/Sidebar/SideBar"
// import CourseDetails from "../../../course_details/CourseDetails"
import NavBar from "../../NavBar/NavBar"
import Course_Details from "../../course_details/Course_Details"
import MyCourses from "../../my_courses/MyCourses"
import { CoursesData } from "../../../../context/courses/Courses"
import { Skeleton, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom"


const MyCoursesAfterLogin = () => {

    const { isSidebarExpanded, loadingForMyCourse, attemptQuiz } = useContext(CoursesData)
    const [loading, setLoading] = useState(true)
    useEffect(() => { setTimeout(() => { setLoading(false) }, 1000) })

    const navigate = useNavigate()

    let data = localStorage?.getItem('reloadquiz-data')
    useEffect(() => {
        console.log(JSON.parse(data))


        if (data) {
            navigate('/learning/my-courses/1')
            attemptQuiz(JSON.parse(data))
            localStorage?.removeItem('reloadquiz-data')
        }

    }, [data])
    return (
        <>

            <>
                <div className="after_login_wrapper">{/* <MyDrawer /> */}</div>
                <NavBar from='after-login' />

                {/* <MyCourses from='after-login' /> */}
                <div>
                    {" "}
                    <SideBar />
                    <div className={isSidebarExpanded ? "after-login-mid open-sidebar" : "after-login-mid closed-sidebar"} style={{ marginLeft: isSidebarExpanded ? '270px' : '100px' }}>
                        <MyCourses from='after-login' />
                    </div>
                </div>


            </>
        </>
    )
}
export default MyCoursesAfterLogin
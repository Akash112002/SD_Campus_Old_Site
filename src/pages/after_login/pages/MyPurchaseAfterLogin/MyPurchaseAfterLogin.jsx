
import { useContext, useEffect, useState } from "react"
import SideBar from "../../../../components/Sidebar/SideBar"
// import CourseDetails from "../../../course_details/CourseDetails"
import NavBar from "../../NavBar/NavBar"
import Course_Details from "../../course_details/Course_Details"
import MyCourses from "../../my_courses/MyCourses"
import { CoursesData } from "../../../../context/courses/Courses"
import { Skeleton, Stack } from "@mui/material";
import MyProfile from "../../../my_profile/MyProfile"
import MyPurchase from "../../../my_purchase/MyPurchase"


const MyPurchaseAfterLogin = () => {

    const { isSidebarExpanded, loadingForMyCourse } = useContext(CoursesData)
    const [loading, setLoading] = useState(true)
    useEffect(() => { setTimeout(() => { setLoading(false) }, 1000) })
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
                        <MyPurchase from='after-login' />
                    </div>
                </div>


            </>
        </>
    )
}
export default MyPurchaseAfterLogin
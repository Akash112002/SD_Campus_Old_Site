import { useContext, useEffect, useState } from "react"
import SideBar from "../../../../components/Sidebar/SideBar"
// import CourseDetails from "../../../course_details/CourseDetails"
import NavBar from "../../NavBar/NavBar"
import Course_Details from "../../course_details/Course_Details"
import MyCourses from "../../my_courses/MyCourses"
import { CoursesData } from "../../../../context/courses/Courses"
import { Skeleton, Stack } from "@mui/material";


const MyCoursesAfterLogin = () => {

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
                    <div className="after-login-mid" style={{ marginLeft: isSidebarExpanded ? '270px' : '100px' }}>
                        {loading ? [1].map(() => {
                            return (
                                <Stack direction="row" sx={{ width: '100%', paddingLeft: '20px' }}>
                                    <Stack direction="column">
                                        <Skeleton variant="rounded" width={210} height={200} />
                                        <Skeleton
                                            variant="text"
                                            height={30}
                                            width={170}
                                            sx={{ fontSize: "1rem" }}
                                        />
                                        <Skeleton
                                            variant="text"
                                            height={20}
                                            width={140}
                                            sx={{ fontSize: "1rem" }}
                                        />
                                        <Skeleton
                                            variant="text"
                                            height={10}
                                            width={110}
                                            sx={{ fontSize: "1rem" }}
                                        />
                                        <Stack direction="row" spacing={1}>
                                            <Skeleton
                                                variant="text"
                                                height={60}
                                                width={100}
                                                sx={{ fontSize: "1rem" }}
                                            />
                                            <Skeleton
                                                variant="text"
                                                height={60}
                                                width={100}
                                                sx={{ fontSize: "1rem" }}
                                            />
                                        </Stack>
                                    </Stack>
                                </Stack>
                            );
                        }) : <MyCourses from='after-login' />}
                    </div>
                </div>


            </>
        </>
    )
}
export default MyCoursesAfterLogin
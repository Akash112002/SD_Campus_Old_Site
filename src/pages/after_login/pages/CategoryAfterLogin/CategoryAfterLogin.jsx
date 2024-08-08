import React, { useContext, useEffect } from "react";
import { CoursesData } from "../../../../context/courses/Courses";
import NavBar from "../../NavBar/NavBar";
import SideBar from "../../../../components/Sidebar/SideBar";
import CategoryPage from "../../../category_page/CategoryPage";
import CourseExamBox from "../../../../components/Course_Exam_Box/Course_Exam_Box";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import './CategoryAfterLogin.css'



const CategoryAfterLogin = () => {
    const { setSidebarExpanded, isSidebarExpanded } = useContext(CoursesData)
    const navigate = useNavigate()
    const { slug, subCategorySlug } = useParams()
    const {
        dropdownCategory,
        getCourses,
        courses,
    } = useContext(CoursesData);


    useEffect(() => {
        if (slug && !subCategorySlug) {
            getCourses(slug, 8, "CategoryPage");
        }
        else if (subCategorySlug) {
            getCourses(slug, 8, "CategoryPage", subCategorySlug);

        }
    }, [slug, subCategorySlug, dropdownCategory])

    const location = useLocation()

    return (
        <>
            <NavBar from='after-login' />
            <div>
                {" "}
                <SideBar />
                <div className={isSidebarExpanded ? "after-login-mid open-sidebar" : "after-login-mid closed-sidebar"} style={{ marginLeft: isSidebarExpanded ? '270px' : '100px' }}>
                    <div className="offering_courses_wrapper category-after-login" >
                        <div>
                            <h1>
                                Offering Courses{" "}
                                {location?.state?.name}
                                {/* {dropdownCategory !== ""
                                    ? courses?.data?.batches
                                        ? `for ${courses?.data?.batches?.[0]?.category?.title}`
                                        : ""
                                    : ""}{" "} */}
                            </h1>
                            {/* <div>
                                <p
                                    className="after_login_view_more"
                                    onClick={() =>
                                        navigate(
                                            `/learning/home/${dropdownCategory == ""
                                                ? courses?.data?.batches?.[0]?.category?.slug
                                                : dropdownCategory
                                            }/view-more/0`
                                        )
                                    }
                                >
                                    View More
                                </p>
                            </div> */}
                        </div>

                        <div >
                            <CourseExamBox
                                from="after-login"
                                source='category-page'
                                courses={courses?.data?.batches}
                            />
                        </div>

                    </div>


                    {/* <CategoryPage from='after-login' /> */}
                </div></div >


        </>
    );
};

export default CategoryAfterLogin;

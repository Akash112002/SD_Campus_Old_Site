import React, { useContext } from "react";
import { CoursesData } from "../../../../context/courses/Courses";
import NavBar from "../../NavBar/NavBar";
import SideBar from "../../../../components/Sidebar/SideBar";
import CategoryPage from "../../../category_page/CategoryPage";


const CategoryAfterLogin = () => {
    const { setSidebarExpanded, isSidebarExpanded } = useContext(CoursesData)



    return (
        <>
            <NavBar from='after-login' />
            <div>
                {" "}
                <SideBar />
                <div className={isSidebarExpanded ? "after-login-mid open-sidebar" : "after-login-mid closed-sidebar"} style={{ marginLeft: isSidebarExpanded ? '270px' : '100px' }}>

                    <CategoryPage from='after-login' />
                </div></div >


        </>
    );
};

export default CategoryAfterLogin;

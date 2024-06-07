import React, { useContext, useState } from "react";
import "./E_Book.css";
import NavBar from "../NavBar/NavBar";
import { CoursesData } from "../../../context/courses/Courses";
import SideBar from "../../../components/Sidebar/SideBar";
import E_book_tabs from "./book_tabs/E_Book_tabs";

const E_Book = () => {
  const [loader, setLoader] = useState(true);

  const { getAllFeed, allFeed, isSidebarExpanded, likeOrRemoveLike, loading } =
    useContext(CoursesData);
  return (
    <>
      <NavBar from="after-login" />

      <div>
        <SideBar />
        <div
          className={
            isSidebarExpanded
              ? "after-login-mid open-sidebar"
              : "after-login-mid closed-sidebar"
          }
          style={{ marginLeft: isSidebarExpanded ? "270px" : "100px" }}
        >
          {" "}
          <div className="ebook_wrapper">
            <div className="ebook_container">
              <E_book_tabs />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default E_Book;

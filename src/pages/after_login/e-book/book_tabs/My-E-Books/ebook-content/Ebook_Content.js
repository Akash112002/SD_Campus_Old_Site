import React, { useContext, useState } from "react";
import "./Ebook_Content.css";
import NavBar from "../../../../NavBar/NavBar";
import SideBar from "../../../../../../components/Sidebar/SideBar";
import { CoursesData } from "../../../../../../context/courses/Courses";
import { FaArrowLeftLong } from "react-icons/fa6";
import { IoShareSocialOutline } from "react-icons/io5";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { HiOutlineViewGrid } from "react-icons/hi";
import { IoDocumentTextOutline } from "react-icons/io5";
import { IoMdArrowDropdown } from "react-icons/io";
import { IoBulbOutline } from "react-icons/io5";

const Ebook_Content = () => {
  const [loader, setLoader] = useState(true);

  const chapter_header = [
    {
      book_name: "Grammer",
      chapters: "10",
    },
    {
      book_name: "English",
      chapters: "8",
    },
  ];

  const chapters = [
    {
      title: "Sainik School E-books English : Chapter-1",
      pages: "10",
      size: "234.08 KB",
    },
    {
      title: "Sainik School E-books English : Chapter-1",
      pages: "10",
      size: "234.08 KB",
    },
    {
      title: "Sainik School E-books English : Chapter-1",
      pages: "10",
      size: "234.08 KB",
    },
    {
      title: "Sainik School E-books English : Chapter-1",
      pages: "10",
      size: "234.08 KB",
    },
  ];

  const { isSidebarExpanded, loading } = useContext(CoursesData);

  return (
    <>
      <NavBar />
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
          <div className="ebook-content-wrapper">
            <div className="ebook-content-wrapper">
              <div className="ebook-content-header">
                <div className="content-header-upper">
                  <div>
                    <FaArrowLeftLong className="uppper-icon" />
                    <h1>SHAKTI Batch for Sainik School E-books English</h1>
                  </div>
                  <IoShareSocialOutline className="uppper-icon" />
                </div>
                <div className="content-header-lower">
                  <div>
                    <IoDocumentTextOutline className="conten-header-icon" />
                    English
                  </div>
                  <div>
                    <HiOutlineViewGrid className="conten-header-icon" />
                    10 PDFs
                  </div>
                  <div>
                    <MdOutlineRemoveRedEye className="conten-header-icon" />
                    Ncert QA
                  </div>
                </div>
              </div>
              {chapter_header.map((item, index) => (
                <div className="ebook-sub" key={index}>
                  <div className="ebook-sub-upper">
                    <div>
                      <h3>{item.book_name}</h3>
                      <p>{item.chapters} Chapters </p>
                    </div>

                    <IoMdArrowDropdown />
                  </div>

                  <p style={{ border: "1px solid #dfdfdf" }}></p>

                  <div className="ebook-sub-lower">
                    {chapters.map((item, index) => (
                      <div className="lower-box" key={index}>
                        <div>
                          {" "}
                          <div className="lower-box-left">
                            <div className="chapter-icon-container">
                              <IoBulbOutline className="chapter-icon" />
                            </div>
                            <div className="chap-left-detail">
                              <h2>{item.title}</h2>
                              <p>
                                <span>{item.pages} Pages</span> |{" "}
                                <span>{item.size} </span>
                              </p>
                            </div>
                          </div>
                          <div className="lower-box-right">
                            <MdOutlineRemoveRedEye
                              className="chapter-icon"
                              style={{ cursor: "pointer" }}
                            />
                          </div>
                        </div>

                        <p style={{ border: "1px solid #dfdfdf" }}></p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              <div className="ebook-sub-upper">
                <div>
                  <h3>Grammar</h3>
                  <p>10 Chapters </p>
                </div>

                <IoMdArrowDropdown />
              </div>

              <div className="ebook-sub-upper">
                <div>
                  <h3>Grammar</h3>
                  <p>10 Chapters </p>
                </div>

                <IoMdArrowDropdown />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Ebook_Content;

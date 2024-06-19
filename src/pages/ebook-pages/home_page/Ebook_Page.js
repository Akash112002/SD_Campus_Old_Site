import React from "react";
import "./Ebook_Page.css";
import Navbar from "./Navbar/Navbar";
import Wrapper from "../../../components/Wrapper/Wrapper";
import Header from "./header/Header";

const Ebook_Page = () => {
  const filters = [
    "All",
    "UGC NET",
    "Govt Entrance ",
    "School Entrance ",
    "Police Exams",
    "Civil Services",
    "SSC",
    "Compeptitve Exams ",
    "Railway",
  ];

  return (
    <>
      <Navbar />
      <div className="eboook-page-wrapper">
        <Wrapper>
          {" "}
          <div className="ebook-page-container">
            <div className="ebbok-page-header">
              {" "}
              <Header />
            </div>

            <div className="ebook-page-filter-container">
              <div className="ebook-page-filter">
                {filters.map((item, index) => (
                  <p key={index}>{item}</p>
                ))}
              </div>
            </div>

            <div className="category-ebook-container">
              {" "}
              <div className="popular-ebooks-container">
                <div className="category-header">
                  <h1>Popular E-Books</h1>
                  <p>View All</p>
                </div>
              </div>
              <div className="high-demanding-ebook-container">
                <div className="category-header">
                  <h1>High Demanding E-Books</h1>
                  <p>View All</p>
                </div>
              </div>
              <div className="popular-ebooks-container">
                <div className="category-header">
                  <h1>Popular E-Books</h1>
                  <p>View All</p>
                </div>
              </div>
              <div className="high-demanding-ebook-container">
                <div className="category-header">
                  <h1>High Demanding E-Books</h1>
                  <p>View All</p>
                </div>
              </div>
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default Ebook_Page;

import React from "react";
import "./SearchPage.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Wrapper from "../../components/Wrapper/Wrapper";
import CourseExamBox from "../../components/Course_Exam_Box/Course_Exam_Box";

const SearchPage = () => {
  return (
    <>
      <Navbar />
      <Wrapper>
        <div className="search_page_container">
          <div className="search_page_upper">
            <h3>Showing results for</h3>
            <div>
              <div className="search_sort">
                <label htmlFor="sort">Sort By : </label>
                <select id="sort">
                  <option value="">Select</option>
                  <option value="relevance">Relevance</option>
                  <option value="popularity">Popularity</option>
                  <option value="hightolow">Price High To Low</option>
                  <option value="lowtohigh">Price Low To High</option>
                </select>
              </div>
            </div>
          </div>
          <div className="search_page_lower">
            <CourseExamBox />
          </div>
        </div>
      </Wrapper>

      <Footer />
    </>
  );
};

export default SearchPage;

import React from "react";
import Wrapper from "../../components/Wrapper/Wrapper";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

const Blog = () => {
  return (
    <>
      <Navbar />
      <div className="blog">
        <Wrapper>
          {" "}
          <div className="blog_wrapper">
            <h1>BLOG</h1>
          </div>
        </Wrapper>
      </div>
      <Footer />
    </>
  );
};

export default Blog;

import React from "react";
import "./Latest_Articles.css";
import article1 from "../../../assets/exmas/article1.png";
import article2 from "../../../assets/exmas/article2.png";
import Wrapper from "../../../components/Wrapper/Wrapper";
import { MdOutlineDateRange } from "react-icons/md";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { useNavigate } from "react-router-dom";

import { HeadProvider, Title, Link, Meta } from 'react-head';

const Latest_Articles = ({ blog }) => {
  const navigate = useNavigate()
  return (
    <>
      <div className="article_wrapper">

        <HeadProvider>
          <Link rel="icon" href="https://www.sdcampus.com/favicon.ico" />
          <Meta name="viewport" content="width=device-width,initial-scale=1" />
          <Link rel="apple-touch-icon" href="https://www.sdcampus.com/logo.png" />
          <Link rel="manifest" href="./site.webmanifest" />
          <Title>SD Campus: India’s Most Affordable Ed-tech Platform for School and Government Entrance Examinations</Title>
          <Meta name="description"
            content="SD Campus is India’s premier online learning platform. Trusted by thousands of students, SD Campus provides quality learning programs for school students for JNV and Sainik School admission tests. Apart from that we also provide Online Coaching for various government competitive exams including SSC, Defence, Teaching, Railway, Police, etc." />
          <Meta name="robots" content="max-image-preview:large" />
          <Link rel="canonical" href={window.location.href} />
          <Meta property="og:locale" content="en_US" />
          <Meta property="og:site_name" content="SD Campus -" />
          <Meta property="og:type" content="website" />
          <Meta property="og:title" content="SD Campus:India’s Most Affordable Ed-tech Platform for School and Government Entrance
    Examinations" />
          <Meta property="og:description"
            content="SD Campus is India’s premier online learning platform. Trusted by thousands of students, SD Campus provides quality learning programs for school students for JNV and Sainik School admission tests. Apart from that we also provide Online Coaching for various government competitive exams including SSC, Defence, Teaching, Railway, Police, etc." />
          <Meta property="og:image" content="https://www.sdcampus.com/feature_image.png" />
          <Meta property="og:image:width" content="560" />
          <Meta property="og:image:height" content="292" />
          <Meta property="og:url" content={window.location.href} />
          <Meta name="twitter:card" content="summary_large_image" />
          <Meta name="twitter:title" content="SD Campus:India’s Most Affordable Ed-tech Platform for School and Government
    Entrance Examinations" />
          <Meta name="twitter:description"
            content="SD Campus is India’s premier online learning platform. Trusted by thousands of students, SD Campus provides quality learning programs for school students for JNV and Sainik School admission tests. Apart from that we also provide Online Coaching for various government competitive exams including SSC, Defence, Teaching, Railway, Police, etc." />
          <Meta name="twitter:image" content="https://www.sdcampus.com/feature_image.png" />
        </HeadProvider>

        <Wrapper>
          <h1 className="article_title">Latest Articles</h1>
          <div className="article_container">
            {/* {latest_articles.map((item, index) => ( */}
            {blog?.blogs?.map((item, index) => (
              <div className="article_box" data-aos="fade-right">
                {/* <img src={latest_articles[0].img} alt="article_img" /> */}
                <img src={item?.featuredImage} alt="article_img" />
                <h2>{item.title?.rendered}</h2>
                <h2>{item.title}</h2>
                <div className="article_lower">
                  <div className="box_lower_left">
                    {/* <div className="box_left_upper">{item.catergory}</div> */}
                    <div className="box_left_lower">
                      <MdOutlineDateRange
                        size={18}
                        style={{ color: "var(--textGray)" }}
                      />
                      {/* {item.date} */}
                      {item.createdAt}
                    </div>
                  </div>

                  <button className="article_readmore_btn" onClick={() => {
                    navigate(`/exams/${item?.category?.slug}/${item?.slug}`, {
                      state: {
                        id: item?.id
                      }
                    })
                  }}>Read More</button>
                </div>
              </div>
            ))}
          </div>
        </Wrapper>
        {/* <div className="pagination">
          <Stack spacing={2}>
            <Pagination count={10} variant="outlined" color="secondary" />
          </Stack>
        </div> */}
      </div>
    </>
  );
};

export default Latest_Articles;

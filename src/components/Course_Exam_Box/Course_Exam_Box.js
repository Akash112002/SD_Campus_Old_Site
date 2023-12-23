import React from "react";
import "./Course_Exam_Box.css";
import poster1 from "../../assets/courses/poster1.png";
import poster2 from "../../assets/courses/poster2.png";
import { IoCalendarOutline } from "react-icons/io5";
import { IoMdStarOutline } from "react-icons/io";
import NotFound from "../NotFound/NotFound";
import { useNavigate } from "react-router-dom";

const Course_Exam_Box = ({ courses, slug, from, filter }) => {
  const quality_courses = [
    {
      img: poster1,
      title: "SSC Foundation Mastery - Live Course",
      start_date: "20 Sep 2023",
      end_date: "26 Nov 2023",
      duration: "6 Months",
      real_price: "2,999",
      sell_price: "1,999",
      discount: "15% OFF",
    },
    {
      img: poster2,
      title: "SSC Foundation Mastery - Live Course",
      start_date: "20 Sep 2023",
      end_date: "26 Nov 2023",
      duration: "6 Months",
      real_price: "2,999",
      sell_price: "1,999",
      discount: "15% OFF",
    },

    {
      img: poster1,
      title: "SSC Foundation Mastery - Live Course",
      start_date: "20 Sep 2023",
      end_date: "26 Nov 2023",
      duration: "6 Months",
      real_price: "2,999",
      sell_price: "1,999",
      discount: "15% OFF",
    },
    {
      img: poster2,
      title: "SSC Foundation Mastery - Live Course",
      start_date: "20 Sep 2023",
      end_date: "26 Nov 2023",
      duration: "6 Months",
      real_price: "2,999",
      sell_price: "1,999",
      discount: "15% OFF",
    },
  ];

  const navigate = useNavigate()
  // console.log(slug)
  return (
    <>
      <div className="quality_courses">
        {/* {quality_courses.map((item, index) => ( */}
        {courses?.data?.length !== 0 ? courses?.data?.slice(0, 4)?.map((item, index) => (
          <div className="quality_course_box" key={index}>
            <img src={item.banner} alt="posterImg" height={180} width={400} />
            <div className="course_box_description">
              <h1>{item?.batchName ? item?.batchName : item?.name}</h1>
              <p>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                  }}
                >
                  <IoCalendarOutline />

                  <span>
                    Start on{" "}
                    <span style={{ fontWeight: "600", color: "#000" }}>
                      {item?.startingDate}
                    </span>{" "}
                    {from !== 'test' && "| End on"}
                    {from !== 'test' && <span style={{ fontWeight: "600", color: "#000" }}>
                      {item?.endingDate}
                    </span>}
                  </span>
                </span>{" "}
              </p>

              <p className="course_duration">
                <IoMdStarOutline /> COURSE DURATION :
                <span style={{ fontWeight: "600", color: "#000" }}>
                  {item.duration}
                </span>
              </p>
              <p className="price_discount">
                <p className="course_price">

                  ₹  {item.salePrice}{" "}
                  <span>
                    <del>
                      {/* ₹ 1000 */}

                      ₹    {item.realPrice}
                    </del>
                  </span>
                </p>
                <p className="course_discount">
                  {/* ({item.discount}) */}
                  {/* ₹ */}

                  {item?.realPrice > item?.salePrice ? (((item?.realPrice - item?.salePrice) / item?.realPrice) * 100) ? parseInt((((item?.realPrice - item?.salePrice) / item?.realPrice) * 100)) : 0 : 0} %

                  {/* {(item?.realPrice - (item?.realPrice * item?.salePrice / 100))} */}
                </p>
              </p>
            </div>
            <div className="courses_btns">
              <button className="explore_now"
                onClick={() => {
                  if (from !== 'test') {
                    navigate(
                      `/${item?.category?.slug !== ""
                        ? item?.category?.slug
                        : "category"
                      }/${item?.batchSlug !== "" ? item?.batchSlug : "batch-name"
                      }`,
                      {
                        state: {
                          id: item?.id,
                        },
                      }
                    )
                  }
                }
                  // if(from=='test'){

                  // }
                }
              // onClick={() => navigate(`/${slug}/${item?.batchSlug}`)}
              >Explore Now</button>
              <button className="buy_now" onClick={() => {
                if (from !== 'test') {
                  navigate(
                    `/${item?.category?.slug !== ""
                      ? item?.category?.slug
                      : "category"
                    }/${item?.batchSlug !== "" ? item?.batchSlug : "batch-name"
                    }`,
                    {
                      state: {
                        id: item?.id,
                        payModal: true
                      },
                    }
                  )
                }
              }
                // if(from=='test'){

                // }
              }>Buy Now</button>
            </div>
          </div>
        )) : (
          <NotFound title={"New Courses"} />
        )}
      </div >
    </>
  );
};

export default Course_Exam_Box;

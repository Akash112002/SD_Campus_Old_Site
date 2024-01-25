import React, { useContext } from "react";
import "./Course_Exam_Box.css";
import { IoCalendarOutline } from "react-icons/io5";
import { IoMdStarOutline } from "react-icons/io";
import { IoIosClock } from "react-icons/io";
import NotFound from "../NotFound/NotFound";
import { useNavigate } from "react-router-dom";
import { CoursesData } from "../../context/courses/Courses";
import toast, { Toaster } from "react-hot-toast";

const Course_Exam_Box = ({ courses, slug, from, filter }) => {
  const navigate = useNavigate();
  const { freePurchaseCourses } = useContext(CoursesData)
  // console.log('COurses', courses)
  return (
    <>
      {/* <Toaster /> */}
      <div className="quality_courses">
        {/* {quality_courses.map((item, index) => ( */}
        {from !== 'myCourses' ? (courses?.length > 0 ? (
          courses?.map((item, index) => (
            <div className="quality_course_box" key={index}>
              <img src={item.banner} alt="posterImg" height={150} width={400} />
              <div className="course_box_description">
                <h1>
                  {/* {item?.batchName ? item?.batchName : item?.name} */}
                  {item.batchName?.slice(0, 25)}
                  {item.batchName?.length > 25 ? "..." : ""}
                </h1>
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
                      {from !== "test" && " | End on "}
                      {from !== "test" && (
                        <span style={{ fontWeight: "600", color: "#000" }}>
                          {item?.endingDate}
                        </span>
                      )}
                    </span>
                  </span>{" "}
                </p>

                <p className="course_duration">
                  <IoIosClock /> Duration :
                  <span style={{ fontWeight: "600", color: "#000" }}>
                    {item.duration} Days
                  </span>
                </p>
                <p className="price_discount">
                  {item?.realPrice == "0" ? (
                    <p className="course_price">Free</p>
                  ) : (
                    <p className="course_price">
                      ₹{item.realPrice == 0 ? 'FREE' : item?.salePrice}{" "}
                      <span>
                        <del>₹{item.realPrice == 0 ? '' : item?.realPrice}</del>
                      </span>
                    </p>
                  )}

                  <p className="course_discount">
                    {(item?.realPrice - item?.salePrice) / item?.realPrice > 0
                      ? (
                        ((item?.realPrice - item?.salePrice) /
                          item?.realPrice) *
                        100
                      ).toFixed(0) + "% OFF"
                      : ""}
                  </p>
                </p>
              </div>

              <div className="courses_btns">
                <button
                  className="explore_now"
                  onClick={() => {
                    if (from !== "test") {
                      navigate(
                        `/${item?.category?.slug !== ""
                          ? item?.category?.slug
                          : "category"
                        }/${item?.batchSlug !== ""
                          ? item?.batchSlug
                          : "batch-name"
                        }`,
                        {
                          state: {
                            id: item?.id,
                          },
                        }
                      );
                    }
                  }}
                // if(from=='test'){

                // }

                // onClick={() => navigate(`/${slug}/${item?.batchSlug}`)}
                >
                  Explore Now
                </button>
                <button
                  className="buy_now"
                  // onClick={() => {
                  //   window.open("https://play.google.com/store/apps/details?id=com.sdcampus.app&hl=en&gl=US", "_blank");
                  // }}
                  onClick={() => {
                    if (from !== "test") {
                      if (localStorage.getItem("isLoggedIn")) {
                        if (item?.salePrice == '0') {
                          freePurchaseCourses(item?.id)

                          setTimeout(() => {
                            navigate('/my-courses')
                          }, 1500)

                        }
                        else {
                          navigate(
                            `/${item?.category?.slug !== ""
                              ? item?.category?.slug
                              : "category"
                            }/${item?.batchSlug !== ""
                              ? item?.batchSlug
                              : "batch-name"
                            }`,
                            {
                              state: {
                                id: item?.id,
                                payModal: true,
                              },
                            }
                          );
                        }
                      } else {
                        navigate("/login");
                      }
                    }
                  }}
                >
                  Buy Now
                </button>
              </div>
            </div>
          ))
        ) : (
          <NotFound title={"Course"} />
        )) : ''}
        {from == 'myCourses' ? courses?.length !== 0 ? (
          courses?.map((item, index) => (
            <div className="quality_course_box" key={index}>
              <img src={item.banner} alt="posterImg" height={150} width={400} />
              <div className="course_box_description">
                <h1>
                  {/* {item?.batchName ? item?.batchName : item?.name} */}
                  {item.batchName?.slice(0, 25)}
                  {item.batchName?.length > 25 ? "..." : ""}
                </h1>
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
                      {from !== "test" && " | End on "}
                      {from !== "test" && (
                        <span style={{ fontWeight: "600", color: "#000" }}>
                          {item?.endingDate}
                        </span>
                      )}
                    </span>
                  </span>{" "}
                </p>

                <p className="course_duration">
                  <IoIosClock /> Duration :
                  <span style={{ fontWeight: "600", color: "#000" }}>
                    {/* {item.duration} Days */}
                    150 Days
                  </span>
                </p>
                <p className="price_discount">
                  {item?.realPrice == "0" ? (
                    <p className="course_price">Free</p>
                  ) : (
                    <p className="course_price">
                      {/* ₹{item.realPrice == 0 ? 'FREE' : item?.salePrice}{" "} */}
                      ₹100{" "}
                      <span>
                        {/* <del>₹{item.realPrice == 0 ? '' : item?.realPrice}</del> */}
                        <del>₹500</del>
                      </span>
                    </p>
                  )}

                  <p className="course_discount">
                    {(item?.realPrice - item?.salePrice) / item?.realPrice > 0
                      ? (
                        ((item?.realPrice - item?.salePrice) /
                          item?.realPrice) *
                        100
                      ).toFixed(0) + "% OFF"
                      : ""}
                  </p>
                </p>
              </div>

              <div className="courses_btns">
                <button
                  className="explore_now"
                  onClick={() => {
                    if (from !== "test") {
                      if (item?.salePrice == '0') {

                        freePurchaseCourses(item?.id)
                        // toast.success("Success")
                        setTimeout(() => {
                          navigate('/my-courses')
                        }, 1500)

                      }
                      else {
                        navigate(
                          `/${item?.category?.slug !== ""
                            ? item?.category?.slug
                            : "category"
                          }/${item?.batchSlug !== ""
                            ? item?.batchSlug
                            : "batch-name"
                          }`,
                          {
                            state: {
                              id: item?.id,
                            },
                          }
                        );
                      }
                    }
                  }}
                // if(from=='test'){

                // }

                // onClick={() => navigate(`/${slug}/${item?.batchSlug}`)}
                >
                  Explore Now
                </button>
                <button
                  className="buy_now"
                  // onClick={() => {
                  //   window.open("https://play.google.com/store/apps/details?id=com.sdcampus.app&hl=en&gl=US", "_blank");
                  // }}
                  onClick={() => {
                    if (from !== "test") {
                      if (localStorage.getItem("isLoggedIn")) {
                        navigate(
                          `/${item?.category?.slug !== ""
                            ? item?.category?.slug
                            : "category"
                          }/${item?.batchSlug !== ""
                            ? item?.batchSlug
                            : "batch-name"
                          }`,
                          {
                            state: {
                              id: item?.id,
                              payModal: true,
                            },
                          }
                        );
                      } else {
                        navigate("/login");
                      }
                    }
                  }}
                >
                  Buy Now
                </button>
              </div>
            </div>
          ))
        ) : (
          <NotFound title={"New Courses"} />
        ) : ""}
      </div >
    </>
  );
};

export default Course_Exam_Box;

import React, { useContext, useEffect } from "react";
import Course_Exam_Box from "../../../components/Course_Exam_Box/Course_Exam_Box";
import { CoursesData } from "../../../context/courses/Courses";
import Wrapper from "../../../components/Wrapper/Wrapper";
import NotFound from "../../../components/NotFound/NotFound";
import { useNavigate } from "react-router-dom";
import { IoCalendarOutline } from "react-icons/io5";

const PaidCourses = ({ from }) => {
  const { getPaidCourses, paidCoursesData, getMyCourses, myCourses } =
    useContext(CoursesData);

  useEffect(() => {
    // getPaidCourses("", 8);
    getMyCourses();
    // console.log('Hello')
  }, []);

  const navigate = useNavigate();
  // console.log('MyCOurses', myCourses)
  let paidMycourses = myCourses?.filter((item) => item?.isPaid);
  console.log("Helper=>", paidMycourses);
  return (
    <>
      <div>
        <div className="new_courses_container">
          <Wrapper>
            {from == "after-login" && (
              <div className="mycourse_container">
                {paidMycourses?.length > 0 ? (
                  paidMycourses?.map((item, index) => (
                    <div className="mycourses_box">
                      <img src={item?.banner} alt="cover" />
                      <div className="mycourse_description">
                        <h2>
                          {item.batchName?.slice(0, 30)}
                          {item.batchName?.length > 30 ? ".." : ""}
                        </h2>
                        <p>
                          <span
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "5px",
                              marginTop: "10px",
                            }}
                          >
                            <IoCalendarOutline />

                            <span>
                              Start on{" "}
                              <span
                                style={{ fontWeight: "600", color: "#000" }}
                              ></span>{" "}
                              | End on{" "}
                              <span
                                style={{ fontWeight: "600", color: "#000" }}
                              >
                                {item?.endingDate}
                              </span>
                            </span>
                          </span>{" "}
                        </p>
                      </div>
                      <div
                        onClick={() => {
                          if (from == "after-login") {
                            console.log('item', item)
                            navigate(`/learning/my-courses/c/${item?.slug}`, {
                              state: {
                                id: item?.batchId,
                                slug: item?.slug,
                              },
                            });
                          } else {
                            navigate(`/my-courses/c/${item?.slug}`, {
                              state: {
                                id: item?.batchId,
                                slug: item?.slug,
                              },
                            });
                          }
                        }}
                      >
                        <button>Let's Study</button>
                      </div>
                    </div>
                  ))
                ) : (
                  <NotFound title={"Course"} />
                )}
              </div>
            )}
            {/* <Course_Exam_Box
              courses={from == 'after-login' ? paidMycourses : myCourses}
              from={from}
            // courses={
            //   filter == "all"
            //     ? courses?.data?.batches
            //     : filter == "free"
            //     ? freeCoursesData
            //     : paidCoursesData
            // }
            // slug={slug}
            // from="course"
            /> */}
          </Wrapper>
        </div>
      </div>
    </>
  );
};

export default PaidCourses;

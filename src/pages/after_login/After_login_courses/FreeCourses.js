import React, { useContext, useEffect } from "react";
import Course_Exam_Box from "../../../components/Course_Exam_Box/Course_Exam_Box";
import { CoursesData } from "../../../context/courses/Courses";
import Wrapper from "../../../components/Wrapper/Wrapper";
import NotFound from "../../../components/NotFound/NotFound";
import { useNavigate } from "react-router-dom";
import { IoCalendarOutline } from "react-icons/io5";

const FreeCourses = ({ from }) => {
  const { getFreeCourses, freeCoursesData, getMyCourses, myCourses } =
    useContext(CoursesData);

  const navigate = useNavigate();

  useEffect(() => {
    getFreeCourses("", 8);
    getMyCourses();
    console.log("Hello");
  }, []);

  console.log("MyCOurses", myCourses);
  let freeMycourses = myCourses?.filter((item) => !item?.isPaid);
  // console.log('Helper=>', freeMycourses)
  return (
    <>
      <div>
        {" "}
        <div className="new_courses_container">
          <Wrapper>
            {from == "after-login" && (
              <div className="mycourse_container">
                {freeMycourses?.length > 0 ? (
                  freeMycourses?.map((item, index) => (
                    <div className="mycourses_box" key={index}>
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
                            navigate(`/learning/my-courses/${item?.slug}`, {
                              state: {
                                id: item?.batchId,
                                slug: item?.slug,
                              },
                            });
                          } else {
                            navigate(`/my-courses/${item?.slug}`, {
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
              courses={from == 'after-login' ? freeMycourses : myCourses}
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

export default FreeCourses;

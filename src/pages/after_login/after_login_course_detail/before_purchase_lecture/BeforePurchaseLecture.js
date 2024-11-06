import React, { useContext, useEffect } from "react";
import "./BeforePurchaseLecture.css";
import maths from "../../../../assets/subjects/math.png";
import science from "../../../../assets/subjects/science.png";
import hindi from "../../../../assets/subjects/hindi.png";
import { IoArrowBack } from "react-icons/io5";
import { CoursesData } from "../../../../context/courses/Courses";
import { useParams } from "react-router-dom";
import moment from "moment";

const BeforePurchaseLecture = ({ setShow, subjectId }) => {
    console.log(subjectId)
    const classes = [
        {
            icon: maths,
            className: "Mathmatics",
            chapters: "16",
        },
        {
            icon: science,
            className: "Chemistry",
            chapters: "12",
        },
        {
            icon: hindi,
            className: "Hindi",
            chapters: "6",
        },
        {
            icon: maths,
            className: "Mathmatics",
            chapters: "16",
        },
        {
            icon: science,
            className: "Chemistry",
            chapters: "12",
        },
        {
            icon: hindi,
            className: "Hindi",
            chapters: "6",
        },
    ];


    //context 
    const { getLectureDetailsOfSubject, prePurchaseSubject } = useContext(CoursesData)


    //batchSlug
    const { subCategorySlug } = useParams()
    // console.log('BatchSlug', subCategorySlug)
    //api call
    useEffect(() => {
        if (subCategorySlug && subjectId) {
            getLectureDetailsOfSubject(subCategorySlug, subjectId)
        }
    }, [subCategorySlug, subjectId])
    useEffect(() => {
        if (prePurchaseSubject) {
            console.log(prePurchaseSubject)
        }

    }, [prePurchaseSubject])



    //time formatting
    function formatDateTime(inputDateTimeString) {
        // var date = new Date(inputDateTimeString);
        var date = moment(inputDateTimeString, "DD-MM-YYYY HH:mm:ss").format(
            "MMM Do YYYY, h:mm A"
        );
        var options = {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "numeric",
            hour12: true,
        };
        var formattedDate = date.toLocaleString("en-US", options);

        // return formattedDate;
        return date;
    }

    return (
        <>
            <div className="before_class_wrapper">
                {/* <h1>
                    <IoArrowBack
                        onClick={() => {
                            setShow({ classes: true, home: false, lecture: false })
                            setSubjectId(false)
                        }}
                        className="back-arrow-btn"
                    />
                    All Subjects{" "}
                </h1>
                <p style={{ border: "1px solid #efefef" }}></p> */}

                <div className="before_classes_inner">
                    <h2>Select your subjects & Start learning </h2>{" "}
                    <p style={{ border: "1px solid #efefef" }}></p>
                    <div className="before_class_container">
                        {prePurchaseSubject?.data?.map((item, index) => (

                            <div className="yt_box" key={index}>
                                {/* <img src={ytposter} alt="ytPoster" /> */}
                                <div style={{ height: "40%" }}>
                                    <img
                                        src=''
                                        alt="playbtn"
                                        className="play_btn_lecture"
                                    />

                                </div>
                                <div className="yt_description" style={{ height: "60%" }}>
                                    <h1 style={{ color: "#000" }}>
                                        {/* {item.lectureTitle
                          ? item?.lectureTitle
                          : item?.lecture_title} */}

                                        {/* {item.lectureTitle?.slice(0, 65)} */}
                                        {/* {item.lectureTitle?.length > 65 ? "..." : ""} */}
                                    </h1>

                                    <div className="descrip_mid">
                                        <div className="left_descrip">
                                            <span>
                                                <span style={{ color: "#000" }}>
                                                    {formatDateTime(item?.starting_date)}{" "}
                                                </span>
                                            </span>
                                            <span>
                                                By:{" "}
                                                <span style={{ color: "#000" }}>
                                                    {item?.teacher?.name}{" "}
                                                </span>
                                            </span>
                                        </div>

                                    </div>


                                </div>
                            </div>

                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default BeforePurchaseLecture;

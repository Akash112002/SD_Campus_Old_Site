import { Category } from "@mui/icons-material";
import axios from "axios";
// import React, { useState } from 'react';

// export const CoursesContext = React.createContext();

// const CoursesProvider = ({ children }) => {

//     return (
//         <CoursesContext.Provider value={contextData}>
//             {children}
//         </CoursesContext.Provider>
//     );
// };

import { createContext, useState } from "react";
import { GET_COURSES } from "../apis/APIS";

export const CoursesData = createContext();
export const CoursesDataContext = ({ children }) => {
    const [courses, setCourses] = useState();
    const [course, setCourse] = useState();
    const [testSeries, setTestSeries] = useState();
    const [testimonial, setTestimonial] = useState();
    const [quiz, setAllQuiz] = useState();
    const [test, setAllTest] = useState();
    const [category, setAllCategory] = useState();
    const [subCategory, setAllSubCategory] = useState();
    const [freeTestSeries, setFreeTestSeries] = useState();
    const [latestTestSeries, setLatestTestSeries] = useState();

    const getCourses = async () => {
        const token = localStorage.getItem("token");
        const authToken = token;
        const config = {
            headers: {
                "content-type": "application/json",
                // Authorization: `Bearer ${authToken}`,
            },
        };
        // console.log("API RESULT => " + process.env.REACT_APP_PRODUCTION_LIVE_URL);
        axios
            .get(
                `${process.env.REACT_APP_PRODUCTION_LIVE_URL}${GET_COURSES}`,
                config
            )
            .then((res) => {
                setCourses(res?.data);
                // console.log('line48', res?.data)
            })
            .catch((e) => console.log(e));
    };
    const getBatchDetailsById = async (Id) => {
        const token = localStorage.getItem("token");
        const authToken = token;
        const config = {
            headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${authToken}`,
            },
        };
        axios
            .get(
                `${process.env.REACT_APP_PRODUCTION_LIVE_URL}/webContains/getBatchDetailsById/${Id}`,
                config
            )
            .then((res) => {
                setCourse(res?.data);
            })
            .catch((e) => console.log(e));
    };
    const getAllTestSeries = async (stream) => {
        const token = localStorage.getItem("token");
        const authToken = token;
        const config = {
            headers: {
                "content-type": "application/json",
                // Authorization: `Bearer ${authToken}`,
            },
        };
        axios
            .get(
                `${process.env.REACT_APP_PRODUCTION_LIVE_URL}/webContains/getAllTestSeries?stream=${stream}`,
                config
            )
            .then((res) => {
                setTestSeries(res?.data);
            })
            .catch((e) => console.log(e));
    };
    const getAllTestimonal = async (stream) => {
        const token = localStorage.getItem("token");
        const authToken = token;
        const config = {
            headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${authToken}`,
            },
        };
        axios
            .get(
                `${process.env.REACT_APP_PRODUCTION_LIVE_URL}/webContains/getAllTestimonal`,
                config
            )
            .then((res) => {
                setTestimonial(res?.data);
            })
            .catch((e) => console.log(e));
    };
    const getAllQuiz = async (stream) => {
        const token = localStorage.getItem("token");
        const authToken = token;
        const config = {
            headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${authToken}`,
            },
        };
        axios
            .get(
                `${process.env.REACT_APP_PRODUCTION_LIVE_URL}/webContains/getAllQuiz`,
                config
            )
            .then((res) => {
                setAllQuiz(res?.data);
            })
            .catch((e) => console.log(e));
    };
    const getAllTest = async (stream) => {
        const token = localStorage.getItem("token");
        const authToken = token;
        const config = {
            headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${authToken}`,
            },
        };
        axios
            .get(
                `${process.env.REACT_APP_PRODUCTION_LIVE_URL}/webContains/getAllTest`,
                config
            )
            .then((res) => {
                setAllTest(res?.data);
            })
            .catch((e) => console.log(e));
    };
    const getAllCategory = async (stream) => {
        const token = localStorage.getItem("token");
        const authToken = token;
        const config = {
            headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${authToken}`,
            },
        };
        axios
            .get(
                `${process.env.REACT_APP_PRODUCTION_LIVE_URL}/webContains/getAllCategory`,
                config
            )
            .then((res) => {
                setAllCategory(res?.data);
            })
            .catch((e) => console.log(e));
    };
    const getAllSubCategory = async (stream) => {
        const token = localStorage.getItem("token");
        const authToken = token;
        const config = {
            headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${authToken}`,
            },
        };
        axios
            .get(
                `${process.env.REACT_APP_PRODUCTION_LIVE_URL}/webContains/getAllSubCategory`,
                config
            )
            .then((res) => {
                setAllSubCategory(res?.data);
            })
            .catch((e) => console.log(e));
    }
    const getFreeTestSeries = async (stream) => {
        const token = localStorage.getItem("token");
        const authToken = token;
        const config = {
            headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${authToken}`,
            },
        };
        axios
            .get(
                `${process.env.REACT_APP_PRODUCTION_LIVE_URL}/webContains/getFreeTestSeries`,
                config
            )
            .then((res) => {
                setFreeTestSeries(res?.data);
            })
            .catch((e) => console.log(e));
    };
    const getAllFreeTest = async () => {
        const token = localStorage.getItem("token");
        const authToken = token;
        const config = {
            headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${authToken}`,
            },
        };
        axios
            .get(
                `${process.env.REACT_APP_PRODUCTION_LIVE_URL}/webContains/getAllFreeTest`,
                config
            )
            .then((res) => {
                setLatestTestSeries(res?.data);
            })
            .catch((e) => console.log(e));
    };
    const getLatestTestSeries = async () => {
        const token = localStorage.getItem("token");
        const authToken = token;
        const config = {
            headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${authToken}`,
            },
        };
        axios
            .get(
                `${process.env.REACT_APP_PRODUCTION_LIVE_URL}/webContains/getLatestTestSeries`,
                config
            )
            .then((res) => {
                setLatestTestSeries(res?.data);
            })
            .catch((e) => console.log(e));
    };
    let contextData = {
        getCourses: getCourses,
        getBatchDetailsById: getBatchDetailsById,
        getAllTestSeries: getAllTestSeries,
        getAllTestimonal: getAllTestimonal,
        getAllQuiz: getAllQuiz,
        getAllTest: getAllTest,
        getAllSubCategory: getAllSubCategory,
        getAllCategory: getAllCategory,
        getFreeTestSeries: getFreeTestSeries,
        getLatestTestSeries: getLatestTestSeries,
        getAllFreeTest: getAllFreeTest,
        testSeries: testSeries,
        courses: courses,
        course: course,
        testimonial: testimonial,
        test: test,
        quiz: quiz,
        category: category,
        subCategory: subCategory,
        freeTestSeries: freeTestSeries,
        latestTestSeries: latestTestSeries,
    };

    // const msg = 'hello'
    return (
        <CoursesData.Provider value={contextData}>{children}</CoursesData.Provider>
    );
};

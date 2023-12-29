import React from 'react'

import { useEffect, useState } from 'react'
import "./TestSeriesCategory.css"
import { Stack, Typography, Skeleton } from '@mui/material'
import "../../home/popularExams/PopularExam.css";
import exams from "../../../assets/exams.png";
// import NotFound from '../../../components/NotFound/NotFound';

const TestSeriesCategoryCard = ({ item, testSeries }) => {
    return (
        <div className="exam_box" id='exam_box' style={{ height: testSeries?.data?.length > 3 ? '100%' : '270px' }} onClick={() => window.open(`${item.link}`, '_blank')}>
            <img src={exams} alt="" style={{ marginTop: '10px' }} />
            <h1>{item.name}</h1>
            <div className="test_count">
                <span style={{ fontWeight: "500" }}>{item?.noOfTest} Total Tests
                </span> |{" "}
                <span className="primary_color">1 Free Tests</span>
            </div>
            {/* <span className="border"></span> */}
            {/* <div className="tests">
                <p>45 Chapter Test</p>
                <p>45 Sectional Test</p>
                <p>45 Full Test</p>
                <p className="more_test">45 More Test</p>
            </div> */}
            <p className="language">{item.language == 'en' ? 'English' : item?.language == 'hi' ? 'Hindi' : 'English & Hindi'}</p>
        </div>
    )
}

export default TestSeriesCategoryCard
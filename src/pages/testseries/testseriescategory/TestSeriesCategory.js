import React from 'react'
import "./TestSeriesCategory.css"
import { Stack, Typography } from '@mui/material'
import "../../home/popularExams/PopularExam.css";
import exams from "../../../assets/exams.png";



const TestSeriesCategory = () => {

    const popular_exams = [
        {
            exam_name: "Delhi Police Constable2023 Mock Test",
            tests: "216 Total Tests",
            chapter_test: "107 Chapter Test",
            sectional_test: "40 Sectional Test",
            full_test: "45 Full Test",
            more_test: "+24 more tests",
            img: exams,
            language: "Hindi / English",
        },
        {
            exam_name: "Delhi Police Constable2023 Mock Test",
            tests: "216 Total Tests",
            chapter_test: "107 Chapter Test",
            sectional_test: "40 Sectional Test",
            full_test: "45 Full Test",
            more_test: "+24 more tests",
            img: exams,
            language: "Hindi / English",
        },
        {
            exam_name: "Delhi Police Constable2023 Mock Test",
            tests: "216 Total Tests",
            chapter_test: "107 Chapter Test",
            sectional_test: "40 Sectional Test",
            full_test: "45 Full Test",
            more_test: "+24 more tests",
            img: exams,
            language: "Hindi / English",
        },
        {
            exam_name: "Delhi Police Constable2023 Mock Test",
            tests: "216 Total Tests",
            chapter_test: "107 Chapter Test",
            sectional_test: "40 Sectional Test",
            full_test: "45 Full Test",
            more_test: "+24 more tests",
            img: exams,
            language: "Hindi / English",
        },
        {
            exam_name: "Delhi Police Constable2023 Mock Test",
            tests: "216 Total Tests",

            chapter_test: "107 Chapter Test",
            sectional_test: "40 Sectional Test",
            full_test: "45 Full Test",
            more_test: "+24 more tests",
            img: exams,
            language: "Hindi / English",
        },
        {
            exam_name: "Delhi Police Constable2023 Mock Test",
            tests: "216 Total Tests",
            chapter_test: "107 Chapter Test",
            sectional_test: "40 Sectional Test",
            full_test: "45 Full Test",
            more_test: "+24 more tests",
            img: exams,
            language: "Hindi / English",
        },
        {
            exam_name: "Delhi Police Constable2023 Mock Test",
            tests: "216 Total Tests",

            chapter_test: "107 Chapter Test",
            sectional_test: "40 Sectional Test",
            full_test: "45 Full Test",
            more_test: "+24 more tests",
            img: exams,
            language: "Hindi / English",
        },
        {
            exam_name: "Delhi Police Constable2023 Mock Test",
            tests: "216 Total Tests",
            chapter_test: "107 Chapter Test",
            sectional_test: "40 Sectional Test",
            full_test: "45 Full Test",
            more_test: "+24 more tests",
            img: exams,
            language: "Hindi / English",
        },
        {
            exam_name: "Delhi Police Constable2023 Mock Test",
            tests: "216 Total Tests",

            chapter_test: "107 Chapter Test",
            sectional_test: "40 Sectional Test",
            full_test: "45 Full Test",
            more_test: "+24 more tests",
            img: exams,
            language: "Hindi / English",
        },
    ];



    return (
        <div className='testseries_category_parent'>

            <Stack direction='column' mt={5} >

                <Typography className='testseries_category_title' sx={{ fontSize: '30px', fontWeight: '600' }}>Test Series by  <span style={{ color: ' rgba(150, 3, 242, 0.75)' }}>Categories</span></Typography>
                <Stack direction="row" spacing={5} mt={5} sx={{ width: '100%', height: '100%' }}>
                    <div className='sidebar_testseries_category'>
                        <ul>
                            <li style={{
                                background: 'rgba(150, 3, 242, 0.75)',
                                boxShadow: '0px 12px 24px 0px rgba(4, 31, 113, 0.20)',
                                color: 'white'
                            }}>  All Exams   </li>
                            <li>  SSC Exams   </li>
                            <li>  Banking Exams   </li>
                            <li>  Civil Services Exams   </li>
                            <li>  Railway Exams   </li>
                            <li>  Defence Exams   </li>
                            <li>  State Govt Exams   </li>
                            <li>  Police Exams   </li>
                            <li>  Insurance Exams   </li>
                            <li>  Nursing Exams   </li>
                            <li>  Other Govt. Exams   </li>



                        </ul>


                    </div>
                    <div className='testseries_category_card_container'>
                        {popular_exams.map((item, index) => (
                            <div className="exam_box" id='exam_box' key={index}>
                                <img src={item.img} alt="" style={{ marginTop: '10px' }} />
                                <h1>{item.exam_name}</h1>
                                <div className="test_count">
                                    <span style={{ fontWeight: "500" }}>{item.tests}</span> |{" "}
                                    <span className="primary_color">1 Free Tests</span>
                                </div>
                                {/* <span className="border"></span> */}
                                <div className="tests">
                                    <p>{item.chapter_test}</p>
                                    <p>{item.sectional_test}</p>
                                    <p>{item.full_test}</p>
                                    <p className="more_test">{item.more_test}</p>
                                </div>
                                <p className="language">{item.language}</p>
                            </div>
                        ))}
                    </div>


                </Stack>


            </Stack>
        </div >
    )
}

export default TestSeriesCategory
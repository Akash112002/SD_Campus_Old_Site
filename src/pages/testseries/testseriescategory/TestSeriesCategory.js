import React, { useEffect, useState } from 'react'
import "./TestSeriesCategory.css"
import { Stack, Typography } from '@mui/material'
import "../../home/popularExams/PopularExam.css";
import exams from "../../../assets/exams.png";





const TestSeriesCategory = ({ getAllTestSeries, testSeries }) => {

    const [category, setCategory] = useState('All Exams')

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

    useEffect(() => {
        getAllTestSeries(category)
    }, [category])


    console.log(testSeries)
    return (
        <div className='testseries_category_parent'>

            <Stack direction='column' mt={5} >

                <Typography className='testseries_category_title' sx={{ fontSize: '30px', fontWeight: '600' }}>Test Series by  <span style={{ color: ' rgba(150, 3, 242, 0.75)' }}>Categories</span></Typography>
                <Stack direction="row" spacing={5} mt={5} sx={{ width: '100%', height: '100%' }}>
                    <div className='sidebar_testseries_category'>
                        <ul>
                            <li style={{
                                background: category == 'All Exams' ? 'rgba(150, 3, 242, 0.75)' : '',
                                boxShadow: category == 'All Exams' ? '0px 12px 24px 0px rgba(4, 31, 113, 0.20)' : '',
                                color: category == 'All Exams' ? 'white' : ''
                            }} onClick={() => setCategory('All Exams')}>  All Exams   </li>
                            <li style={{
                                background: category == 'SSC Exams' ? 'rgba(150, 3, 242, 0.75)' : '',
                                boxShadow: category == 'SSC Exams' ? '0px 12px 24px 0px rgba(4, 31, 113, 0.20)' : '',
                                color: category == 'SSC Exams' ? 'white' : ''
                            }} onClick={() => setCategory('SSC Exams')}>  SSC Exams   </li>
                            <li style={{
                                background: category == 'Banking Exams' ? 'rgba(150, 3, 242, 0.75)' : '',
                                boxShadow: category == 'Banking Exams' ? '0px 12px 24px 0px rgba(4, 31, 113, 0.20)' : '',
                                color: category == 'Banking Exams' ? 'white' : ''
                            }} onClick={() => setCategory('Banking Exams')}>  Banking Exams   </li>
                            <li style={{
                                background: category == 'Civil Services Exams' ? 'rgba(150, 3, 242, 0.75)' : '',
                                boxShadow: category == 'Civil Services Exams' ? '0px 12px 24px 0px rgba(4, 31, 113, 0.20)' : '',
                                color: category == 'Civil Services Exams' ? 'white' : ''
                            }} onClick={() => setCategory('Civil Services Exams')}>  Civil Services Exams   </li>
                            <li style={{
                                background: category == 'Railway Exams' ? 'rgba(150, 3, 242, 0.75)' : '',
                                boxShadow: category == 'Railway Exams' ? '0px 12px 24px 0px rgba(4, 31, 113, 0.20)' : '',
                                color: category == 'Railway Exams' ? 'white' : ''
                            }} onClick={() => setCategory('Railway Exams')}>  Railway Exams   </li>
                            <li style={{
                                background: category == 'Defence Exams' ? 'rgba(150, 3, 242, 0.75)' : '',
                                boxShadow: category == 'Defence Exams' ? '0px 12px 24px 0px rgba(4, 31, 113, 0.20)' : '',
                                color: category == 'Defence Exams' ? 'white' : ''
                            }} onClick={() => setCategory('Defence Exams')}>  Defence Exams   </li>
                            <li style={{
                                background: category == 'State Govt Exams' ? 'rgba(150, 3, 242, 0.75)' : '',
                                boxShadow: category == 'State Govt Exams' ? '0px 12px 24px 0px rgba(4, 31, 113, 0.20)' : '',
                                color: category == 'State Govt Exams' ? 'white' : ''
                            }} onClick={() => setCategory('State Govt Exams')}>  State Govt Exams   </li>
                            <li style={{
                                background: category == 'Police Exams' ? 'rgba(150, 3, 242, 0.75)' : '',
                                boxShadow: category == 'Police Exams' ? '0px 12px 24px 0px rgba(4, 31, 113, 0.20)' : '',
                                color: category == 'Police Exams' ? 'white' : ''
                            }} onClick={() => setCategory('Police Exams')}>  Police Exams   </li>
                            <li style={{
                                background: category == 'Insurance Exams' ? 'rgba(150, 3, 242, 0.75)' : '',
                                boxShadow: category == 'Insurance Exams' ? '0px 12px 24px 0px rgba(4, 31, 113, 0.20)' : '',
                                color: category == 'Insurance Exams' ? 'white' : ''
                            }} onClick={() => setCategory('Insurance Exams')}>  Insurance Exams   </li>
                            <li style={{
                                background: category == 'Nursing Exams' ? 'rgba(150, 3, 242, 0.75)' : '',
                                boxShadow: category == 'Nursing Exams' ? '0px 12px 24px 0px rgba(4, 31, 113, 0.20)' : '',
                                color: category == 'Nursing Exams' ? 'white' : ''
                            }} onClick={() => setCategory('Nursing Exams')}>  Nursing Exams   </li>
                            <li style={{
                                background: category == 'Othe Govt Exams' ? 'rgba(150, 3, 242, 0.75)' : '',
                                boxShadow: category == 'Othe Govt Exams' ? '0px 12px 24px 0px rgba(4, 31, 113, 0.20)' : '',
                                color: category == 'Othe Govt Exams' ? 'white' : ''
                            }} onClick={() => setCategory('Other Govt. Exams')}>  Other Govt. Exams   </li>



                        </ul>


                    </div>
                    <div className='testseries_category_card_container'>
                        {testSeries?.data?.length > 0 ? testSeries?.data?.map((item, index) => (
                            <div className="exam_box" id='exam_box' key={index} style={{ height: testSeries?.data?.length > 3 ? '100%' : '270px' }}>
                                <img src={exams} alt="" style={{ marginTop: '10px' }} />
                                <h1>{item.name}</h1>
                                <div className="test_count">
                                    <span style={{ fontWeight: "500" }}>216 Total Tests
                                    </span> |{" "}
                                    <span className="primary_color">1 Free Tests</span>
                                </div>
                                {/* <span className="border"></span> */}
                                <div className="tests">
                                    <p>45 Chapter Test</p>
                                    <p>45 Sectional Test</p>
                                    <p>45 Full Test</p>
                                    <p className="more_test">45 More Test</p>
                                </div>
                                <p className="language">{item.language == 'en' ? 'English' : item?.language == 'hi' ? 'Hindi' : 'English & Hindi'}</p>
                            </div>
                        )) : <p style={{ width: '100%' }}>No Result</p>}
                    </div>


                </Stack>


            </Stack>
        </div >
    )
}

export default TestSeriesCategory
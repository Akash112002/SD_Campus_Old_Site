import React from 'react'
import './TestSeries.css'
import '../home/HomePage.css'
import Banner from '../home/banner/Banner'
import Wrapper from '../../components/Wrapper/Wrapper'
import NewTestSeries from './newtestseries/NewTestSeries'
import Refer from '../home/refer/Refer'
import PopularExams from '../home/popularExams/PopularExams'
import TestSeriesCategory from './testseriescategory/TestSeriesCategory'
import Testimonial from '../home/testimonial/Testimonial'
import LiveTestQuiz from './livetestquiz/LiveTestQuiz'

const TestSeries = () => {
    return (
        <><div style={{ marginLeft: '60px', marginRight: '60px    ' }}>
            <section className="hero_section">
                <Banner />
            </section>
            <section className="new_test_series">
                <Wrapper>
                    <NewTestSeries />
                </Wrapper>
            </section>
            <section className="test_series_category">
                <Wrapper>
                    <TestSeriesCategory />
                </Wrapper>
            </section>
            <section className="popular_exams">
                <Wrapper>
                    <PopularExams title="Test Series" />
                </Wrapper>
            </section>

            <section className="refer_section">
                <Wrapper>
                    <Refer />
                </Wrapper>
            </section>
            <section className="live_test_quiz">
                <Wrapper>
                    <LiveTestQuiz />
                </Wrapper>
            </section>

            <section className="testimonials_section">
                <Wrapper>
                    <Testimonial />
                </Wrapper>
            </section>

        </div>
        </>
    )
}

export default TestSeries
import React from 'react';
import "./LiveTestQuiz.css"
import { Stack, Typography } from '@mui/material';
import { LiveTestQuizCard } from '../components/LiveTestQuizCard';

const LiveTestQuiz = () => {
    return (
        <div className='live_testseries_parent'>
            <Stack direction='column' mt={5} >
                <div className='chip_title_container'>
                    <Typography className='live_testseries_title' sx={{ fontSize: '30px', fontWeight: '600' }}>All Live Tests &   <span style={{ color: ' rgba(150, 3, 242, 0.75)' }}>Free</span> Quizzes</Typography>

                    <div className='live_test_chips'>
                        <span className='live_test_chips_alltest'>All Tests</span>
                        <span className='live_test_chips_alltest'>Live Tests</span>
                        <span className='live_test_chips_alltest'>Quizzes</span>
                    </div>
                </div>
                <div className='live_testseries_card_container'>
                    <LiveTestQuizCard />
                    <LiveTestQuizCard />
                    <LiveTestQuizCard />
                    <LiveTestQuizCard />
                    <LiveTestQuizCard />
                    <LiveTestQuizCard />
                </div>



            </Stack>
        </div >
    )
}

export default LiveTestQuiz
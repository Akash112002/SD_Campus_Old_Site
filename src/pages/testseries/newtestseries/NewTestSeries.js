import React from 'react'
import './NewTestSeries.css'
import { Stack, Typography } from '@mui/material'
import NewTestSeriesCard from '../components/NewTestSeriesCard'


const NewTestSeries = () => {
    return (
        <div className='new_testseries_parent'>
            <Stack direction='column' mt={5} >

                <Typography className='new_testseries_title' sx={{ fontSize: '30px', fontWeight: '600' }}>New Test Series <span style={{ color: ' rgba(150, 3, 242, 0.75)' }}>for you</span></Typography>
                <div className='new_testseries_card_container'>
                    <NewTestSeriesCard />
                    <NewTestSeriesCard />
                    <NewTestSeriesCard />
                    <NewTestSeriesCard />
                    <NewTestSeriesCard />
                    <NewTestSeriesCard />
                    <NewTestSeriesCard />

                </div>



            </Stack>
        </div >
    )
}

export default NewTestSeries
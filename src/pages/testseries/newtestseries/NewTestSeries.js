import React, { useState } from 'react'
import './NewTestSeries.css'
import { Stack, Typography } from '@mui/material'
import NewTestSeriesCard from '../components/NewTestSeriesCard'
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';

const NewTestSeries = () => {
    const [size, setSize] = useState(0)
    const handleClick = (to) => {

        if (to == 'forward')
            setSize(size - 350)
        else setSize(size + 350)

    }
    return (
        <div className='new_testseries_parent'>
            <Stack direction='column' mt={5} >

                <Typography className='new_testseries_title' sx={{ fontSize: '30px', fontWeight: '600' }}>New Test Series <span style={{ color: ' rgba(150, 3, 242, 0.75)' }}>for you</span></Typography>
                <div className='new_testseries_card_container' style={{ display: 'flex', alignItems: 'center' }}>
                    <KeyboardArrowRightIcon fontSize="large" sx={{ position: 'absolute', right: '20px', border: '1px solid black', borderRadius: '50%', "&:hover": 'back' }} className='right_icon' onClick={() => handleClick('forward')} />
                    <NewTestSeriesCard size={size} />
                    <NewTestSeriesCard size={size} />
                    <NewTestSeriesCard size={size} />
                    <NewTestSeriesCard size={size} />
                    <NewTestSeriesCard size={size} />

                    <KeyboardArrowLeftIcon fontSize="large" sx={{ position: 'absolute', left: '20px', border: '1px solid black', borderRadius: '50%' }} className='left_icon' onClick={() => handleClick('backward')} />
                </div>



            </Stack>
        </div >
    )
}

export default NewTestSeries
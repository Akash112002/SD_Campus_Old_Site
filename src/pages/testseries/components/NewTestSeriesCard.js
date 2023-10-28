import React from 'react'
import './NewTestSeriesCard.css'
import testseriesdemoimg from '../../../assets/testseries/newtestseries.png'
import language from '../../../assets/testseries/language.png'
import { Typography } from '@mui/material'

const NewTestSeriesCard = () => {
    return (
        <div className='new_testseries_card_parent'>

            <div className='new_testseries_card_img'>
                <img src={testseriesdemoimg} alt='testseries' />
            </div>
            <div className='new_testseries_card_title'>
                <Typography sx={{ fontWeight: '700' }}>IB Security Assistant & MTS Mock Test
                    Series 2023 (New)</Typography>
            </div>
            <div className='new_testseries_card_tests'>
                <Typography>188 Total Tests | <span style={{ color: '#25CD71' }}>1 Free  </span></Typography>
            </div>
            <div className='new_testseries_card_language'>
                <Typography sx={{ color: '#333' }}> <img src={language} alt='language' style={{ marginRight: '20px' }} />English, Hindi  </Typography>
            </div>


        </div>
    )
}

export default NewTestSeriesCard
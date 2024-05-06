import { Typography } from '@mui/material'
import React, { useEffect } from 'react'
import success from '../../data/success.png'
import { useNavigate } from 'react-router-dom'

const OrderSuccess = () => {
    const navigate = useNavigate()
    useEffect(() => {
        setTimeout(() => { navigate('/learning') }, 2000)
    }, [])
    return (
        <div style={{ width: '100%', height: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <img src={success} alt='failed' style={{ height: '100px', width: '100px' }} />
            <Typography variant='h5' color='green'>Payment Success</Typography>
            <Typography variant='h7' color='blue'>Redirecting....</Typography>
        </div>
    )
}

export default OrderSuccess
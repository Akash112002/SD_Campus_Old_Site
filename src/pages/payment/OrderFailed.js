import React, { useContext, useEffect } from 'react'
import failed from '../../data/failed.png'
import { Typography } from '@mui/material'
// import { StoreData } from '../../context/Store'
import { useNavigate } from 'react-router-dom'

const OrderFailed = () => {
    // const { txn, getTxn } = useContext(StoreData)
    const navigate = useNavigate()
    useEffect(() => {
        // getTxn()
        setTimeout(() => { navigate('/learning') }, 2000)
    }, [])
    // console.log(txn)
    return (
        <div style={{ width: '100%', height: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <img src={failed} alt='failed' style={{ height: '100px', width: '100px' }} />
            <Typography variant='h5' color='error'>Payment Failed</Typography>
            <Typography variant='h7' color='blue'>Redirecting....</Typography>
        </div>
    )
}

export default OrderFailed
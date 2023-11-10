import React from 'react'
import './NotFound.css'
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';


const NotFound = () => {
    return (
        <div className='not_found_parent' style={{ width: '100%' }} >Not Found  <ErrorOutlineIcon fontSize='large' sx={{ marginLeft: '20px' }} /></div>
    )
}

export default NotFound
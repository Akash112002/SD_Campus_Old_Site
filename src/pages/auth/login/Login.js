import React, { useContext, useState } from 'react'
import login_bg from '../../../assets/login/login_bg.png';
import './Login.css'
import { Button, Typography } from '@mui/material';

import IconButton from '@mui/material/IconButton';
// import Input from '@mui/material/Input';
// import FilledInput from '@mui/material/FilledInput';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
// import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
// import TextField from '@mui/material/TextField';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import googleIcon from '../../../assets/googleIcon.png'
import { CoursesData } from '../../../context/courses/Courses';
import { useNavigate } from 'react-router-dom';
const Login = () => {


    const navigate = useNavigate()
    const { login } = useContext(CoursesData)
    const [showPassword, setShowPassword] = useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);
    const handleMouseDownPassword = (event) => {
        event.preventDefault();
    };


    const [userDetails, setUserDetails] = useState({

        email_phoneNumber: '', password: '', deviceName: 'POCO',
        deviceConfig: 'ABC123', fcmtoken: ''

    });





    const handleChange = (e) => {
        const { name, value } = e.target;
        setUserDetails(prev => ({ ...prev, [name]: value }))
    }


    const handleSubmit = () => {
        login(userDetails)
    }
    // console.log(userDetails)

    return (
        <div className='login_container'>
            <div className='login_left'>
                <img src={login_bg} style={{ objectFit: 'cover', height: '100%', width: '100%' }} />
            </div>
            <div className='login_right'>
                <Typography className='login_right_title' >Welcome Back</Typography>
                <div className='login_right_input_container'>
                    <FormControl variant="outlined">
                        <InputLabel >Email</InputLabel>
                        <OutlinedInput
                            className='input_email'
                            // id="outlined-adornment-password"
                            // type={showPassword ? 'text' : 'password'}
                            type='email'
                            name='email_phoneNumber'
                            onChange={(e) => handleChange(e)}
                            endAdornment={
                                <InputAdornment position="end">
                                    {/* <IconButton
                                    // aria-label="toggle password visibility"
                                    // onClick={handleClickShowPassword}
                                    // onMouseDown={handleMouseDownPassword}
                                    // edge="end"
                                    >
                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton> */}
                                </InputAdornment>
                            }
                            label="Email"
                        />
                    </FormControl>
                    <FormControl variant="outlined">

                        <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
                        <OutlinedInput
                            className='input_email'
                            id="outlined-adornment-password"
                            type={showPassword ? 'text' : 'password'}
                            name='password'
                            onChange={(e) => handleChange(e)}
                            endAdornment={
                                <InputAdornment position="end">
                                    <IconButton
                                        aria-label="toggle password visibility"
                                        onClick={handleClickShowPassword}
                                        onMouseDown={handleMouseDownPassword}
                                        edge="end"
                                    >
                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            }
                            label="Password"
                        />
                    </FormControl>
                </div>
                <p className='login_forgetPassword'>
                    {/* <Link to  Forget Password */}
                </p>
                <div className='login_right_button_cont'>
                    <Button className='login_right_button' onClick={handleSubmit}>Login</Button>
                </div>
                <div className='login_right_register'>
                    <p>Create an account? <span onClick={() => navigate('/signup')} style={{ cursor: 'pointer' }}>Register</span></p>

                </div>
                <div className='login_right_sign_in_with'>
                    <p>---- or sign in with ----</p>

                </div>
                <div className='login_right_google'>

                    <img src={googleIcon} alt='google' />
                </div>
            </div>
        </div>
    )
}

export default Login
import React, { useContext, useState } from 'react'
import login_bg from '../../../assets/login/login_bg.png';
import './Signup.css'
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
const Signup = () => {

    const navigate = useNavigate()
    const { register } = useContext(CoursesData)

    const [userDetails, setUserDetails] = useState({
        FullName: '',
        email: '', password: '',
        mobileNumber: ''
        , deviceName: 'POCO',
        deviceConfig: 'ABC123'

    });

    const [showPassword, setShowPassword] = React.useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);
    const handleMouseDownPassword = (event) => {
        event.preventDefault();
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUserDetails(prev => ({ ...prev, [name]: value }))
    }


    const handleSubmit = () => {
        register(userDetails)
    }
    // console.log(userDetails)
    return (
        <div className='login_container'>
            <div className='login_left'>
                <img src={login_bg} style={{ objectFit: 'cover', height: '100%', width: '100%' }} />
            </div>
            <div className='login_right'>
                <Typography className='login_right_title' >Welcome Signup</Typography>
                <div className='login_right_input_container'>
                    <FormControl variant="outlined">
                        <InputLabel >Full Name</InputLabel>
                        <OutlinedInput
                            className='input_email'
                            // id="outlined-adornment-password"
                            // type={showPassword ? 'text' : 'password'}
                            onChange={(e) => handleChange(e)}
                            name="FullName"
                            type='text'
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
                        <InputLabel >Email</InputLabel>
                        <OutlinedInput
                            className='input_email'
                            // id="outlined-adornment-password"
                            // type={showPassword ? 'text' : 'password'}
                            name='email'
                            type='email'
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

                        <InputLabel htmlFor="outlined-adornment-password">Mobile Number</InputLabel>
                        <OutlinedInput
                            className='input_email'
                            id="outlined-adornment-password"
                            name='mobileNumber'
                            onChange={(e) => handleChange(e)}
                            type='number'
                            endAdornment={
                                <InputAdornment position="end">
                                    <IconButton
                                        aria-label="toggle password visibility"
                                        onClick={handleClickShowPassword}
                                        onMouseDown={handleMouseDownPassword}
                                        edge="end"
                                    >
                                        {/* {showPassword ? <VisibilityOff /> : <Visibility />} */}
                                    </IconButton>
                                </InputAdornment>
                            }
                            label="Password"
                        />
                    </FormControl>
                    <FormControl variant="outlined">

                        <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
                        <OutlinedInput
                            className='input_email'
                            id="outlined-adornment-password"
                            name='password'
                            onChange={(e) => handleChange(e)}
                            type={showPassword ? 'text' : 'password'}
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
                    <Button className='login_right_button' onClick={handleSubmit}>Sign Up</Button>
                </div>

                <div className='login_right_sign_in_with'>
                    <p>---- Or Register with  ----</p>

                </div>
                <div className='login_right_google'>

                    <img src={googleIcon} alt='google' />
                </div>
                <div className='login_right_register'>
                    <p>I have an account-<span onClick={() => navigate('/login')} style={{ cursor: 'pointer' }}>Login </span></p>

                </div>
            </div>
        </div>
    )
}

export default Signup
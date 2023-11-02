import React from 'react'
import login_bg from '../../../assets/login/login_bg.png';
import './Login.css'
import { Button, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Input from '@mui/material/Input';
import FilledInput from '@mui/material/FilledInput';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import GoogleIcon from '@mui/icons-material/Google';
import { Link } from 'react-router-dom';
const Login = () => {

    const [showPassword, setShowPassword] = React.useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);
    const handleMouseDownPassword = (event) => {
        event.preventDefault();
    };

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
                    <Button className='login_right_button'>Login</Button>
                </div>
                <div className='login_right_register'>
                    <p>Create an account? <span>Register</span></p>

                </div>
                <div className='login_right_sign_in_with'>
                    <p>---- or sign in with ----</p>

                </div>
                <div className='login_right_google'>
                    <GoogleIcon />

                </div>
            </div>
        </div>
    )
}

export default Login
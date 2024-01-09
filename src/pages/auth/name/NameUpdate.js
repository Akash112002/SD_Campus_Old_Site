import React, { useContext, useState } from "react";
import login_bg from "../../../assets/login/login_pic.png";
import logo from "../../../assets/login/logo.png";
import "./NameUpdate.css";
import { Button, Typography } from "@mui/material";
import IconButton from "@mui/material/IconButton";
// import Input from '@mui/material/Input';
// import FilledInput from '@mui/material/FilledInput';
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
// import FormHelperText from '@mui/material/FormHelperText';
import FormControl from "@mui/material/FormControl";
// import TextField from '@mui/material/TextField';
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import googleIcon from "../../../assets/googleIcon.png";
import { CoursesData } from "../../../context/courses/Courses";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Toaster } from "react-hot-toast";

const NameUpdate = () => {

    const [searchParams, setSearchParams] = useSearchParams();
    const refer = searchParams.get('refer')

    const navigate = useNavigate();
    const { updateUserName } = useContext(CoursesData);
    const [showPassword, setShowPassword] = useState(false);
    const location = useLocation();
    const handleClickShowPassword = () => setShowPassword((show) => !show);
    const handleMouseDownPassword = (event) => {
        event.preventDefault();
    };

    const [userDetails, setUserDetails] = useState();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUserDetails(value)
        // setUserDetails((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        updateUserName(userDetails, refer);
    };
    console.log(userDetails)

    return (
        <div className="login_container">
            <div className="login_left">
                <img
                    src={login_bg}
                    style={{ objectFit: "cover", height: "100%", width: "100%" }}
                />
            </div>
            <Toaster />
            <div className="login_right">
                <img src={logo} alt="logo" />
                <Typography className="login_right_title">
                    <span style={{ color: "#6e6e6e", fontSize: "25px" }}>Welcome to</span>{" "}
                    <br />
                    <span>SD Campus</span>
                </Typography>
                <div className="login_right_input_container">
                    <p>Please enter your name </p>
                    <FormControl variant="outlined" className="email_input_conatiner">
                        <InputLabel style={{ width: "20rem" }}>Name</InputLabel>
                        <OutlinedInput
                            className="input_email"
                            type="text"
                            name="name"
                            onChange={(e) => handleChange(e)}
                        // label="number"
                        />
                    </FormControl>
                </div>
                {/* <p className="login_forgetPassword">Forgot Password?</p> */}
                <div className="login_right_button_cont">
                    <Button className="login_right_button" onClick={handleSubmit}>
                        Update
                    </Button>
                </div>
                <p style={{ paddingTop: '10px', margin: "0px 10px 0px 10px" }}>By signing up, you agree to our <a style={{ color: "#9603f2" }} href="https://www.sdcampus.com/privacy-policy">Privacy Policy</a> and <a style={{ color: "#9603f2" }} href="https://www.sdcampus.com/terms-and-conditions">Terms of Service</a></p>

                {/* <div className="login_right_sign_in_with">
          <p>───── or sign in with ─────</p>
        </div>
        <div className="login_right_google">
          <img src={googleIcon} alt="google" />
        </div> */}
            </div>
        </div>
    );
};

export default NameUpdate;

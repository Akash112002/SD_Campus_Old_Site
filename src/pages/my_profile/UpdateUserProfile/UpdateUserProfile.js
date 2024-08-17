import React, { useContext, useState } from "react";
import login_bg from "../../../assets/login/login_pic.png";
import logo from "../../../assets/login/logo.png";
// import "./UpdateUserProfile.css";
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
import EditIcon from "@mui/icons-material/Edit";

const UpdateUserProfile = ({ userData, handleClose }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const ref = searchParams.get("ref");

  const navigate = useNavigate();
  const { updateUserProfile } = useContext(CoursesData);
  const [userDetails, setUserDetails] = useState({
    FullName: userData?.FullName,
    email: userData?.email,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    // setUserDetails(value)
    setUserDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    // console.log('Details', userDetails)
    updateUserProfile(userDetails);
    handleClose();
  };
  // console.log(userDetails)
  const [isEdit, setIsEdit] = useState(true);
  return (
    <div>
      {/* <div className="login_left">
                <img
                    src={login_bg}
                    style={{ objectFit: "cover", height: "100%", width: "100%" }}
                />
            </div> */}
      {/* <Toaster /> */}

      {/* <img src={logo} alt="logo" /> */}
      <Typography
        className="login_right_title"
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "20px",
        }}
      >
        {/* <span style={{ color: "#6e6e6e", fontSize: "25px" }}>Welcome to</span>{" "}
                <br /> */}
        <span>Personal Information</span>
        <p onClick={() => setIsEdit(!isEdit)} style={{ cursor: "pointer" }}>
          <EditIcon />
        </p>
      </Typography>
      <div className="login_right_input_container">
        {/* <p>Please enter your name </p> */}
        <FormControl variant="outlined" className="email_input_conatiner">
          {isEdit ? (
            <Typography
              sx={{ display: "flex", gap: "10px", alignItems: "center" }}
            >
              <span style={{ fontSize: "20px", fontWeight: "900" }}>Name:</span>
              <span>{userData?.FullName}</span>
            </Typography>
          ) : (
            <>
              {" "}
              <InputLabel style={{ width: "4rem" }}>Name</InputLabel>
              <OutlinedInput
                className="input_email"
                type="text"
                name="FullName"
                value={userDetails?.FullName}
                onChange={(e) => handleChange(e)}
                // label="number"
              />
            </>
          )}
        </FormControl>
        <FormControl variant="outlined" className="email_input_conatiner">
          {isEdit ? (
            <Typography
              sx={{ display: "flex", gap: "10px", alignItems: "center" }}
            >
              <span style={{ fontSize: "20px", fontWeight: "900" }}>
                Email:
              </span>
              <span>{userData?.email}</span>
            </Typography>
          ) : (
            <>
              <InputLabel style={{ width: "20rem" }}>Email</InputLabel>
              <OutlinedInput
                className="input_email"
                type="email"
                name="email"
                value={userDetails?.email}
                onChange={(e) => handleChange(e)}
                // label="number"
              />
            </>
          )}
        </FormControl>
        <Typography sx={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <span style={{ color: "black", fontSize: "20px", fontWeight: "900" }}>
            Mobile:
          </span>
          <span>{userData?.phoneNumber}</span>
        </Typography>
      </div>
      {/* <p className="login_forgetPassword">Forgot Password?</p> */}
      <div className="login_right_button_cont">
        {!isEdit && (
          <Button className="login_right_button" onClick={handleSubmit}>
            Save Changes
          </Button>
        )}
      </div>
    </div>
  );
};

export default UpdateUserProfile;

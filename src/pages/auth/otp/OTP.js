import React from "react";
import login_bg from "../../../assets/login/otp_bg.png";
import otp from "../../../assets/login/otp_img.png";
import "./OTP.css";
import { Button, Typography } from "@mui/material";
import OutlinedInput from "@mui/material/OutlinedInput";

const OTP = () => {



  
  return (
    <div className="otp_container">
      <div className="otp_left">
        <img
          src={login_bg}
          style={{ objectFit: "cover", height: "100%", width: "100%" }}
        />
      </div>
      <div className="otp_right">
        <div className="otp_right_img">
          <img
            src={otp}
            alt="otp"
            style={{ objectFit: "cover", height: "100%", width: "100%" }}
          />
        </div>
        <Typography
          className="otp_right_title"
          sx={{ fontWeight: "600", fontSize: "28px" }}
        >
          Enter OTP
        </Typography>

        <div className="otp_right_register" s>
          <p>
            <span
              style={{
                fontWeight: "500",
                color: "var(--textGray)",
              }}
            >
              Sent on 1234567890
            </span>{" "}
            <span style={{ cursor: "pointer" }}>Change</span>
          </p>
        </div>
        <div className="otp_right_input_container">
          <OutlinedInput
            className="otp_input"
            placeholder=""
            style={{ border: "none", outline: "none" }}
          />
          <OutlinedInput
            className="otp_input"
            placeholder=""
            style={{ border: "none", outline: "none" }}
          />
          <OutlinedInput
            className="otp_input"
            placeholder=""
            style={{ border: "none", outline: "none" }}
          />
          <OutlinedInput
            className="otp_input"
            placeholder=""
            style={{ border: "none", outline: "none" }}
          />
          <OutlinedInput
            className="otp_input"
            placeholder=""
            style={{ border: "none", outline: "none" }}
          />
          <OutlinedInput
            className="otp_input"
            placeholder=""
            style={{ border: "none", outline: "none" }}
          />
        </div>

        <div className="otp_right_button_cont">
          <Button className="otp_right_button">Verify</Button>
        </div>
        <div className="otp_right_register">
          <p>
            Did not recieve the code?{" "}
            <span style={{ cursor: "pointer" }}>Try again</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OTP;

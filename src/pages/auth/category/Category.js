import React from "react";
import "./Category.css";
import categoryImg from "../../../assets/category.png";
import logo from "../../../assets/logo.png";
import {
  Button,
  FormControl,
  InputLabel,
  OutlinedInput,
  Typography,
} from "@mui/material";

const Category = () => {
  return (
    <>
      <div className="category_wrapper">
        <div className="category_main_container">
          <div className="category_left">
            <img src={categoryImg} alt="category_pic.png" />
          </div>

          <div className="category_right">
            <div className="category_right_img">
              <img src={logo} alt="logo.png" />
            </div>

            <h1 className="category_right_title">
              Select the goal you want...
            </h1>

            {/* <div className="category_right_input_container">
              <p>Please enter your mobile number to category </p>
              <FormControl variant="outlined">
                <InputLabel style={{ width: "20rem" }}>
                  Please Enter Your Name
                </InputLabel>
                <OutlinedInput
                  className="category_input_email"
                  type="text"
                  name="user_phone"
                  //   onChange={(e) => handleChange(e)}
                  label="number"
                />
              </FormControl>
            </div> */}

            <div className="cat-cont">
              <div className="cat-input">
                <input placeholder="Please enter your name" />
              </div>
              <div className="select-cat-cont">
                <h3>Select your category</h3>
                <div>
                  <p>Competitive Exam</p>
                  <p>School Entrance Exams</p>
                  <p>UGC NET Exams</p>
                  <p>Teacher Exams</p>
                </div>
              </div>
              <div>
                <select>
                  <option>Select Sub-Category</option>
                  <option>Sub-1</option>
                  <option>Sub-2</option>
                  <option>Sub-3</option>
                </select>
              </div>
            </div>

            <div className="category_right_button_cont">
              <Button className="category_right_btn">Continue</Button>
            </div>

            <p
              style={{ paddingTop: "10px", margin: "0px 10px 0px 10px" }}
              className="category_bottom_text"
            >
              By signing up, you agree to our{" "}
              <a
                style={{ color: "#9603f2" }}
                href="https://www.sdcampus.com/privacy-policy"
              >
                Privacy Policy
              </a>{" "}
              and{" "}
              <a
                style={{ color: "#9603f2" }}
                href="https://www.sdcampus.com/terms-and-conditions"
              >
                Terms of Service
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Category;

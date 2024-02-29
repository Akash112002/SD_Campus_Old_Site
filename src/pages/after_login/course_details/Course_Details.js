import React, { useContext, useEffect, useState } from "react";
import "./Course_Details.css";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";

const Course_Details = () => {
  const DrawerHeader = styled("div")(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    padding: theme.spacing(0, 1),
    ...theme.mixins.toolbar,
  }));
  return (
    <>
      <DrawerHeader />
      <div className="afterlogin_course_details_wrapper">
        <div className="afterlogin_coursedetails_upper">
          <div className="afterlogin_coursedetails_left">
            <h1>Course Description</h1>
            <p style={{ border: "1px solid black" }}></p>
          </div>
          <div className="afterlogin_coursedetails_right"></div>
        </div>
      </div>
    </>
  );
};

export default Course_Details;

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Login } from "@mui/icons-material";
import { CoursesDataContext } from "./context/courses/Courses";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <CoursesDataContext>
        <App />
      </CoursesDataContext>
    </BrowserRouter>
  </React.StrictMode>
);

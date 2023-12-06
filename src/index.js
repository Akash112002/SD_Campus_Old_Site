import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { HashRouter } from "react-router-dom";
import { Login } from "@mui/icons-material";
import { CoursesDataContext } from "./context/courses/Courses";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <HashRouter>
      <CoursesDataContext>
        <ScrollToTop />
        <App />
      </CoursesDataContext>
    </HashRouter>
  </React.StrictMode>
);

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { HashRouter, BrowserRouter } from "react-router-dom";
import { Login } from "@mui/icons-material";
import { CoursesDataContext } from "./context/courses/Courses";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import CacheBuster from 'react-cache-buster';
import packageInfo from '../package.json';
import { HelmetProvider } from "react-helmet-async";
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <CoursesDataContext>

        <ScrollToTop />
        <CacheBuster
          currentVersion={packageInfo.version}
          isEnabled={true} //If false, the library is disabled.
          isVerboseMode={true} //If true, the library writes verbose logs to console.
          metaFileDirectory={'.'} //If public assets are hosted somewhere other than root on your server.
        >
          <HelmetProvider>
            <App />
          </HelmetProvider>
        </CacheBuster>

      </CoursesDataContext>
    </BrowserRouter>
  </React.StrictMode>
);

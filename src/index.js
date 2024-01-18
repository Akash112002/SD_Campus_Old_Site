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

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Structured data for you",
  description: "This is an article that demonstrates structured data.",
  image: "https://upload.wikimedia.org/wikipedia/commons/4/40/JSON-LD.svg",
  datePublished: new Date("2021-09-04T09:25:01.340Z").toISOString(),
  author: {
    "@type": "Person",
    name: "John Reilly",
    url: "https://twitter.com/johnny_reilly",
  }
}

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

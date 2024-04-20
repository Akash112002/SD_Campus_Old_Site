import React from "react";
import "./Report.css";
import Textarea from "@mui/joy/Textarea";

const Report = () => {
  return (
    <>
      <div className="report-wrapper">
        <div className="report-box">
          <h2>Report</h2>
          <p style={{ border: "1px solid #dfdfdf" }}></p>

          <div className="report-lower">
            <Textarea
              minRows={4}
              maxRows={4}
              placeholder="Write your review here"
            />

            <button className="report-btn">Submit</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Report;

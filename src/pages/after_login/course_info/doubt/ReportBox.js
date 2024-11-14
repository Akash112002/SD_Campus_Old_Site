import React from "react";
import { IoClose } from "react-icons/io5";
import "./ReportBox.css";

const ReportBox = () => {
  return (
    <>
      <div className="report-wrapper">
        <div className="report-upper">
          <h1>Select Report</h1>
          <IoClose className="report-close" />
        </div>
        <p style={{ border: "1px solid #dfdfdf" }}></p>

        <div className="report-lower-box">
          <div className="report-options">
            {" "}
            <div>
              <label>
                <p>Harrasment or hateful speech</p>{" "}
                <input type="radio" name="option" value="1" />
              </label>
            </div>
            <div>
              <label>
                {" "}
                <p>Violence or physical harm</p>
                <input type="radio" name="option" value="2" />
              </label>
            </div>
            <div>
              <label>
                <p>Suspicious, spam, or fake</p>
                <input type="radio" name="option" value="3" />
              </label>
            </div>
            <div>
              <label>
                <p>Adult content</p>
                <input type="radio" name="option" value="4" />
              </label>
            </div>
            <div>
              <label>
                {" "}
                <p>Other</p>
                <input type="radio" name="option" value="5" />
              </label>
            </div>
          </div>
          <div className="report-input-box">
            <input type="text" placeholder="Tell us more about the issue." />
          </div>

          <p style={{ border: "1px solid #dfdfdf" }}></p>
          <div className="report-btn">
            <button className="cancel-rep">Cancel</button>
            <button className="rep">Report</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ReportBox;

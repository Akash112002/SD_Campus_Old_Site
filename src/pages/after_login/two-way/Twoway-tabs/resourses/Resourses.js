import React from "react";
import "./Resourses.css";
import pdfIcon from "../../../../../assets/live/pdf.png";
import downloadIcon from "../../../../../assets/live/downloadpdf.png";

const Resourses = () => {
  return (
    <>
      <div className="twoway_resourses">
        <p className="twoway_resourses_title">Resoures shared with you</p>
        <p style={{ border: "1px solid #e7e7e7" }}></p>
        <div className="twoway_resourses_pdf">
          <div className="dpp_notes_download">
            <img src={pdfIcon} alt="pdficon" />
            <p>resoures 1 </p>
            <img src={downloadIcon} alt="downloadpdf" />
          </div>

          <div className="dpp_notes_download">
            <img src={pdfIcon} alt="pdficon" />
            <p>resourses 2</p>
            <img src={downloadIcon} alt="downloadpdf" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Resourses;

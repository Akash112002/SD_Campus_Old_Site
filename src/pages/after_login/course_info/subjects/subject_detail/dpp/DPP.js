import React from "react";
import "./DPP.css";
import pdfIcon from "../../../../../../assets/live/pdf.png";
import downloadIcon from "../../../../../../assets/live/downloadpdf.png";
import Wrapper from "../../../../../../components/Wrapper/Wrapper";

const DPP = () => {
  const dpp = [
    {
      heading: "Lecture 1",
      title: "Notes Name",
      icon: pdfIcon,
      downloadIcon: downloadIcon,
      size: "2.5 MB",
    },
    {
      heading: "Lecture 1",
      title: "Notes Name",
      icon: pdfIcon,
      downloadIcon: downloadIcon,
      size: "2.5 MB",
    },
    {
      heading: "Lecture 1",
      title: "Notes Name",
      icon: pdfIcon,
      downloadIcon: downloadIcon,
      size: "2.5 MB",
    },
    {
      heading: "Lecture 1",
      title: "Notes Name",
      icon: pdfIcon,
      downloadIcon: downloadIcon,
      size: "2.5 MB",
    },
    {
      heading: "Lecture 1",
      title: "Notes Name",
      icon: pdfIcon,
      downloadIcon: downloadIcon,
      size: "2.5 MB",
    },
    {
      heading: "Lecture 1",
      title: "Notes Name",
      icon: pdfIcon,
      downloadIcon: downloadIcon,
      size: "2.5 MB",
    },
    {
      heading: "Lecture 1",
      title: "Notes Name",
      icon: pdfIcon,
      downloadIcon: downloadIcon,
      size: "2.5 MB",
    },
    {
      heading: "Lecture 1",
      title: "Notes Name",
      icon: pdfIcon,
      downloadIcon: downloadIcon,
      size: "2.5 MB",
    },
    {
      heading: "Lecture 1",
      title: "Notes Name",
      icon: pdfIcon,
      downloadIcon: downloadIcon,
      size: "2.5 MB",
    },
    {
      heading: "Lecture 1",
      title: "Notes Name",
      icon: pdfIcon,
      downloadIcon: downloadIcon,
      size: "2.5 MB",
    },
    {
      heading: "Lecture 1",
      title: "Notes Name",
      icon: pdfIcon,
      downloadIcon: downloadIcon,
      size: "2.5 MB",
    },
    {
      heading: "Lecture 1",
      title: "Notes Name",
      icon: pdfIcon,
      downloadIcon: downloadIcon,
      size: "2.5 MB",
    },
  ];

  return (
    <>
      <div className="dpp_wrapper">
        <Wrapper>
          <div className="dpp_download_container">
            {dpp.map((item, index) => (
              <div className="dpp_download_box" key={index}>
                <p className="dpp_heading">{item.heading}</p>
                <p style={{ border: "1px solid #efefef" }}></p>
                <div className="dpp_box">
                  <div className="dpp_left">
                    <img src={item.icon} alt="icon" />
                    <div>
                      <p className="dpp_title">{item.title}</p>
                      <p className="dpp_size">{item.size}</p>
                    </div>
                  </div>
                  <div className="dpp_right">
                    <img src={item.downloadIcon} alt="icon" />
                  </div>
                </div>
                <p style={{ border: "1px solid #efefef" }}></p>
                <div className="dpp_box">
                  <div className="dpp_left">
                    <img src={item.icon} alt="icon" />
                    <div>
                      <p className="dpp_title">{item.title}</p>
                      <p className="dpp_size">{item.size}</p>
                    </div>
                  </div>
                  <div className="dpp_right">
                    <img src={item.downloadIcon} alt="icon" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default DPP;

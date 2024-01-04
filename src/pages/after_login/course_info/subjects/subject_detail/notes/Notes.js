import React from "react";
import "./Notes.css";
import pdfIcon from "../../../../../../assets/live/pdf.png";
import downloadIcon from "../../../../../../assets/live/downloadpdf.png";
import Wrapper from "../../../../../../components/Wrapper/Wrapper";

const Notes = () => {
  const notes = [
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
      <div className="notes_wrapper">
        <Wrapper>
          <div className="pdf_download_container">
            {notes.map((item, index) => (
              <div className="pdf_download_box" key={index}>
                <p className="pdf_heading">{item.heading}</p>
                <p style={{ border: "1px solid #efefef" }}></p>
                <div className="pdf_box">
                  <div className="pdf_left">
                    <img src={item.icon} alt="icon" />
                    <div>
                      <p className="pdf_title">{item.title}</p>
                      <p className="pdf_size">{item.size}</p>
                    </div>
                  </div>
                  <div className="pdf_right">
                    <img src={item.downloadIcon} alt="icon" />
                  </div>
                </div>
                <p style={{ border: "1px solid #efefef" }}></p>
                <div className="pdf_box">
                  <div className="pdf_left">
                    <img src={item.icon} alt="icon" />
                    <div>
                      <p className="pdf_title">{item.title}</p>
                      <p className="pdf_size">{item.size}</p>
                    </div>
                  </div>
                  <div className="pdf_right">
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

export default Notes;

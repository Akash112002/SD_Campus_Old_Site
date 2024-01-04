import React, { useContext, useEffect } from "react";
import "./Notes.css";
import pdfIcon from "../../../../../../assets/live/pdf.png";
import downloadIcon from "../../../../../../assets/live/downloadpdf.png";
import Wrapper from "../../../../../../components/Wrapper/Wrapper";
import { CoursesData } from "../../../../../../context/courses/Courses";

const Notes = ({ subjectData }) => {
  const { notesOfBatch, getNotes } = useContext(CoursesData)
  useEffect(() => {
    getNotes(subjectData?.batchId, subjectData?.subjectId)
  }, [])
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

  // console.log(notesOfBatch)

  return (
    <>
      <div className="notes_wrapper">
        <Wrapper>
          <div className="pdf_download_container">
            {notesOfBatch.map((item, index) => (
              <div className="pdf_download_box" key={index}>
                <p className="pdf_heading">{item.title}</p>
                <p style={{ border: "1px solid #efefef" }}></p>
                {item?.res?.map((resItem, index) => {
                  return <div className="pdf_box">
                    <div className="pdf_left">
                      <img src={pdfIcon} alt="icon" />
                      <div>
                        <p className="pdf_title">{resItem.resource_title}</p>
                        <p className="pdf_size">{resItem.size}</p>
                      </div>
                    </div>
                    <div className="pdf_right">
                      {/* <img src={resItem.downloadIcon} alt="icon" /> */}
                      <img src={downloadIcon} alt="icon" />
                    </div>
                  </div>
                })}

                {/* <p style={{ border: "1px solid #efefef" }}></p> */}

              </div>
            ))}
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default Notes;

import React, { useContext, useEffect } from "react";
import "./Notes.css";
import pdfIcon from "../../../../../../assets/live/pdf.png";
import downloadIcon from "../../../../../../assets/live/downloadpdf.png";
import Wrapper from "../../../../../../components/Wrapper/Wrapper";
import { CoursesData } from "../../../../../../context/courses/Courses";


const Notes = ({ subjectData }) => {
  const { notesOfBatch, getNotes } = useContext(CoursesData)
  useEffect(() => {
    getNotes(subjectData?.batchSlug, subjectData?.subjectId)
  }, [])

  const handleDownload = (url) => {
    const fileUrl = url;
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = 'downloaded-file';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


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
                        <p className="pdf_size">{resItem?.file.fileSize}</p>
                      </div>
                    </div>
                    <div className="pdf_right">
                      {/* <img src={resItem.downloadIcon} alt="icon" /> */}
                      <img src={downloadIcon} alt="icon" onClick={() => handleDownload(resItem?.file?.fileLoc)} />
                      {/* <PDFViewer pdfUrl={resItem?.file?.fileLoc} /> */}
                      {/* <button>
                        <downloadIcon />
                        <a href={resItem?.file?.fileLoc} download="My_File.pdf"> </a>
                       </button> */}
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

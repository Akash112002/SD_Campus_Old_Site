import React, { useContext, useEffect } from "react";
import "./Notes.css";
import pdfIcon from "../../../../../../assets/live/pdf.png";
import downloadIcon from "../../../../../../assets/live/downloadpdf.png";
import Wrapper from "../../../../../../components/Wrapper/Wrapper";
import { CoursesData } from "../../../../../../context/courses/Courses";
import { PdfPreview } from "../../../../../../PDFViewer";

import CloseIcon from '@mui/icons-material/Close';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';


import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useNavigate } from "react-router-dom";

const style = {
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '100%',
  marginTop: '10px',
  bgcolor: 'background.paper',
  // border: '2px solid #000',
  zIndex: '1000',
  boxShadow: 24,
  p: 4,
};

const Notes = ({ subjectData }) => {

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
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



  const navigate = useNavigate()
  if (!localStorage.getItem('isLoggedIn')) {
    navigate('/login')
  }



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
                      <div key={index}>
                        <p className="pdf_title">{resItem?.resource_title}</p>
                        <p className="pdf_size">{resItem?.file?.fileSize}</p>
                      </div>
                    </div>
                    <div className="pdf_right">
                      {/* <img src={resItem.downloadIcon} alt="icon" /> */}
                      <img src={downloadIcon ?? ""} alt="icon" onClick={() => handleDownload(resItem?.file?.fileLoc)} />
                      {/* <span style={{ cursor: 'pointer', marginLeft: '20px' }} onClick={handleOpen}><RemoveRedEyeIcon sx={{ color: '#b142f5' }} /></span> */}
                      <div>


                        {/* <div style={{ ...style, display: open ? 'block' : 'none' }}>

                          <Box sx={style}>
                            <span className="cross-icon" onClick={handleClose}><CloseIcon /></span>
                            <PdfPreview pdfUrl={resItem?.file?.fileLoc} />
                          </Box>

                        </div> */}
                      </div>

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
        </Wrapper >
      </div >
    </>
  );
};

export default Notes;

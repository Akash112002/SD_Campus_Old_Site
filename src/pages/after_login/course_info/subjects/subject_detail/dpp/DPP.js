import React, { useContext, useEffect, useState } from "react";
import "./DPP.css";
import pdfIcon from "../../../../../../assets/live/pdf.png";
import downloadIcon from "../../../../../../assets/live/downloadpdf.png";
import Wrapper from "../../../../../../components/Wrapper/Wrapper";
import { CoursesData } from "../../../../../../context/courses/Courses";
import { useNavigate } from "react-router-dom";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { IoClose } from "react-icons/io5";
import { Viewer } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";

const DPP = ({ subjectData }) => {
  const { dppsOfBatch, getDPPs } = useContext(CoursesData);
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains("modal-wrapper")) {
      closeModal();
    }
  };

  useEffect(() => {
    getDPPs(subjectData?.batchSlug, subjectData?.subjectId);
  }, []);

  const handleDownload = (url) => {
    // console.log(url);
    const fileUrl = url;
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = "downloaded-file";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const navigate = useNavigate();
  if (!localStorage.getItem("isLoggedIn")) {
    navigate("/login");
  }
  console.log("dppsss", dppsOfBatch);
  const [selectedPdf, setSelectedPdf] = useState(-1)
  const defaultLayoutPluginInstance = defaultLayoutPlugin();

  return (
    <>
      <div className="dpp_wrapper">
        <Wrapper>
          <div className="dpp_download_container">
            {dppsOfBatch?.length > 0 ? (
              dppsOfBatch?.map((item, index) => (
                <div className="dpp_download_box" key={index}>
                  <p className="dpp_heading">{item?.title}</p>
                  <p style={{ border: "1px solid #efefef" }}></p>
                  {/* {item?.res?.map((item2, index) => { */}

                  {/* // return ( */}
                  <div className="dpp_box" key={index}>
                    <div className="dpp_left">
                      <img src={pdfIcon} alt="icon" />
                      <div>
                        <p className="dpp_title">{item?.res[0]?.resource_title}</p>
                        <p className="dpp_size">{item?.res[0]?.file?.fileSize}</p>
                      </div>
                    </div>
                    <div className="dpp_right">
                      {isOpen && selectedPdf == index && (
                        <div
                          className="modal-wrapper"
                          onClick={handleOverlayClick}
                        >
                          <div className="modal-container">
                            <IoClose
                              className="close-button"
                              onClick={closeModal}
                            />
                            <Viewer
                              fileUrl={item?.res[0]?.file?.fileLoc}
                              plugins={[defaultLayoutPluginInstance]}
                              defaultToolbarSlot={(toolbarSlot) => {
                                return (
                                  <>
                                    {toolbarSlot}
                                    <style>
                                      {`.rpv-toolbar__item--download { display: none !important; }`}
                                    </style>
                                  </>
                                );
                              }}
                            />
                          </div>
                        </div>
                      )}
                      <span
                        style={{ cursor: "pointer", marginLeft: "20px" }}
                        onClick={() => {
                          // console.log('Link of file', item)
                          setSelectedPdf(index)
                          openModal()
                        }}
                      >
                        <RemoveRedEyeIcon sx={{ color: "#b142f5" }} />
                      </span>
                    </div>
                  </div>
                  {/* // ); */}
                  {/* // })} */}
                </div>
              ))
            ) : (
              <div
                style={{
                  height: "50vh",
                  fontSize: "25px",
                  display: "flex",
                  alignItems: "center",
                  width: "100%",
                }}
              >
                No DPP Available
              </div>
            )}
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default DPP;

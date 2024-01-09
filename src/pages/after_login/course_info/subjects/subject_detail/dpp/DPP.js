import React, { useContext, useEffect } from "react";
import "./DPP.css";
import pdfIcon from "../../../../../../assets/live/pdf.png";
import downloadIcon from "../../../../../../assets/live/downloadpdf.png";
import Wrapper from "../../../../../../components/Wrapper/Wrapper";
import { CoursesData } from "../../../../../../context/courses/Courses";

const DPP = ({ subjectData }) => {
  const { dppsOfBatch, getDPPs } = useContext(CoursesData)
  useEffect(() => {
    getDPPs(subjectData?.batchSlug, subjectData?.subjectId)
  }, [])
  const handleDownload = (url) => {
    // console.log(url);
    const fileUrl = url;
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = 'downloaded-file';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };



  return (
    <>
      <div className="dpp_wrapper">
        <Wrapper>
          <div className="dpp_download_container">
            {dppsOfBatch?.length > 0 ? dppsOfBatch?.map((item, index) => (
              <div className="dpp_download_box" key={index}>
                <p className="dpp_heading">{item.title}</p>
                <p style={{ border: "1px solid #efefef" }}></p>
                {item.res.map((item2) => {
                  return (
                    <div className="dpp_box">
                      <div className="dpp_left">
                        <img src={pdfIcon} alt="icon" />
                        <div>
                          <p className="dpp_title">{item2.resource_title}</p>
                          <p className="dpp_size">{item2.file?.fileSize}</p>
                        </div>
                      </div>
                      <div className="dpp_right">
                        <img src={downloadIcon} alt="icon" />
                      </div>
                    </div>
                  )
                })}
                {/* <p style={{ border: "1px solid #efefef" }}></p>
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
                </div> */}
              </div>
            )) : <div style={{ height: '50vh', fontSize: '25px', display: 'flex', alignItems: 'center', width: '100%' }}>No DPP Available</div>}
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default DPP;

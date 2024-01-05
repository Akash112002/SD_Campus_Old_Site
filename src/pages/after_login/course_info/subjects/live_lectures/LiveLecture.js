import React, { useState , useContext, useEffect } from "react";
import "./LiveLecture.css";
import { MdForum } from "react-icons/md";
import { FaAngleDown } from "react-icons/fa6";
import Navbar from "../../../../../components/Navbar/Navbar";
import Footer from "../../../../../components/Footer/Footer";
import Wrapper from "../../../../../components/Wrapper/Wrapper";
import liveImg from "../../../../../assets/live.png";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import { LuSendHorizonal } from "react-icons/lu";
import pdficon from "../../../../../assets/live/pdf.png";
import downloadpdf from "../../../../../assets/live/downloadpdf.png";
import LectureVideos from "../../../../../components/LectureVideos/LectureVideos";
import avatarimg from "../../../../../assets/live/avatar.png";
import ReactPlayer from "react-player";
import { useParams } from "react-router-dom";
import CryptoJS from 'crypto-js';
import { CoursesData } from "../../../../../context/courses/Courses";

const LiveLecture = () => {
  const {batchSlug , hashId} = useParams();
  let secretKey = "SDCAMPUS";
  const bytes = CryptoJS.AES.decrypt(CryptoJS.enc.Base64.parse(hashId).toString(CryptoJS.enc.Utf8), secretKey);;
  const Id = bytes.toString(CryptoJS.enc.Utf8);
   console.log(hashId , batchSlug);
  const { lectureDetails , getLectureById} = useContext(CoursesData);
  useEffect(() => {
    getLectureById(Id , batchSlug);
  }, []);
  const [isChatVisible, setChatVisible] = useState(false);

  const handleToggleChat = () => {
    setChatVisible((prevVisibility) => !prevVisibility);
  };
  return (
    <>
      <Navbar />
      <div className="livelecture_wrapper">
        <Wrapper>
          <div className="livelecture_container">
            <div className="livelecture_upper">
              <div className="live_left">
                <div className="left_upper">
                  {" "}
                  {/* <img src={liveImg} alt="Live Img" /> */}
                  <div style={{ borderRadius: "20px" }}>
                    {" "}
                    {/* app or yt --> two condition -----> Live Or Recorded  
                        if lIve then chat open  and if app then hlsplayer , youtube then youtube player 
                        take care of if student will not go on youtb */}
                    { (lectureDetails?.lectureType !== 'APP' && lectureDetails.LiveOrRecorded == "Live") && 
                    // <ReactPlayer
                    //   url={ lectureDetails?.link}
                    //   width="98%"
                    //   height="100%"
                    //   controls
                    //   className="custom-player"
                    // /> 
                    <iframe src={lectureDetails?.link}></iframe>
                    }
                    { (lectureDetails?.lectureType !== 'APP' && lectureDetails.LiveOrRecorded == "Recorded") && 
                  //   <ReactPlayer
                  //   url={ lectureDetails?.link}
                  //   width="98%"
                  //   height="100%"
                  //   controls
                  //   className="custom-player"
                  // />
                  <iframe src={lectureDetails?.link}></iframe>
                  }
                  { (lectureDetails?.lectureType === 'APP' && lectureDetails.LiveOrRecorded == "Live") && 
                    // <ReactPlayer
                    //   url={ lectureDetails?.link}
                    //   width="98%"
                    //   height="100%"
                    //   controls
                    //   className="custom-player"
                    // /> 
                  <iframe src={lectureDetails?.link}></iframe>}
                    { (lectureDetails?.lectureType === 'APP' && lectureDetails.LiveOrRecorded == "Recorded") && 
                  //   <ReactPlayer
                  //   url={ lectureDetails?.link}
                  //   width="98%"
                  //   height="100%"
                  //   controls
                  //   className="custom-player"
                  // /> 
                  <iframe src={lectureDetails?.link}></iframe>
                  }
                  
                  </div>
                  <h1>
                    {lectureDetails?.lectureTitle}
                  </h1>
                  <p>
                    By:{" "}
                    <span style={{ fontWeight: "600", color: "#000" }}>
                      {lectureDetails?.teacher?.name}
                    </span>
                  </p>
                </div>

                <div className="live_dpp">
                  <p className="live_dpp_title">DPP Shared with you</p>
                  <p style={{ border: "1px solid #e7e7e7" }}></p>
                  { (lectureDetails?.material?.fileLoc ||  lectureDetails?.dpp?.fileLoc) && <div className="live_dpp_pdf">
                    { lectureDetails?.material?.fileName && <div className="dpp_notes_download">
                      <img src={pdficon} alt="pdficon" />
                      {lectureDetails?.material?.fileName}
                      <img src={downloadpdf} alt="downloadpdf" />
                    </div>}
                    { lectureDetails?.dpp?.fileName && <div className="dpp_notes_download">
                      <img src={pdficon} alt="pdficon" />
                      {lectureDetails?.dpp?.fileName}
                      <img src={downloadpdf} alt="downloadpdf" />
                    </div>}
                  </div> }
                </div>
              </div>
              <div className="live_right">
                <div className="live_comment" onClick={handleToggleChat}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <MdForum className="live_icon" />
                    <span>Live Comments</span>
                  </div>

                  <FaAngleDown className="live_icon" />
                </div>

                {/* live chat box  */}

                {isChatVisible && (
                  <div className="chat-box">
                    <div className="inner_chat">
                      <Stack direction="column" spacing={3}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          {" "}
                          <Avatar alt="Remy Sharp" src={avatarimg} />
                          <span
                            style={{
                              fontWeight: "500",
                              color: "var(--textGray)",
                            }}
                          >
                            <span style={{ fontWeight: "600", color: "#000" }}>
                              Jay
                            </span>{" "}
                            : Dolor Sit Amet
                          </span>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          {" "}
                          <Avatar alt="Remy Sharp" src={avatarimg} />
                          <span
                            style={{
                              fontWeight: "500",
                              color: "var(--textGray)",
                            }}
                          >
                            <span style={{ fontWeight: "600", color: "#000" }}>
                              Jay
                            </span>{" "}
                            : Dolor Sit Amet
                          </span>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          {" "}
                          <Avatar alt="Remy Sharp" src={avatarimg} />
                          <span
                            style={{
                              fontWeight: "500",
                              color: "var(--textGray)",
                            }}
                          >
                            <span style={{ fontWeight: "600", color: "#000" }}>
                              Jay
                            </span>{" "}
                            : Dolor Sit Amet
                          </span>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          {" "}
                          <Avatar alt="Remy Sharp" src={avatarimg} />
                          <span
                            style={{
                              fontWeight: "500",
                              color: "var(--textGray)",
                            }}
                          >
                            <span style={{ fontWeight: "600", color: "#000" }}>
                              Jay
                            </span>{" "}
                            : Dolor Sit Amet
                          </span>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          {" "}
                          <Avatar alt="Remy Sharp" src={avatarimg} />
                          <span
                            style={{
                              fontWeight: "500",
                              color: "var(--textGray)",
                            }}
                          >
                            <span style={{ fontWeight: "600", color: "#000" }}>
                              Jay
                            </span>{" "}
                            : Dolor Sit Amet
                          </span>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          {" "}
                          <Avatar alt="Remy Sharp" src={avatarimg} />
                          <span
                            style={{
                              fontWeight: "500",
                              color: "var(--textGray)",
                            }}
                          >
                            <span style={{ fontWeight: "600", color: "#000" }}>
                              Jay
                            </span>{" "}
                            : Dolor Sit Amet
                          </span>
                        </div>
                      </Stack>
                      <p
                        style={{
                          border: "1px solid #e7e7e7",
                          marginTop: "1.5rem",
                        }}
                      ></p>

                      <div className="inner_chat_lower">
                        <Avatar alt="Remy Sharp" src={avatarimg} />
                        <div className="chat_input_box">
                          <input type="text" placeholder="Comment" />
                          <LuSendHorizonal className="send_icon" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* live chat box  */}
              </div>
            </div>

            <div className="upcoming_lectures">
              <h2>Upcoming Lectures</h2>
              <LectureVideos />
              <LectureVideos />
            </div>

            <div className="previous_lectures">
              <h2>Previous Lectures</h2>
              <LectureVideos />
              <LectureVideos />
            </div>
          </div>
        </Wrapper>
      </div>
      <Footer />
    </>
  );
};

export default LiveLecture;

import React, { useState } from "react";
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

const LiveLecture = () => {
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
                    <ReactPlayer
                      url="your-video-file.mp4"
                      width="98%"
                      height="100%"
                      controls
                      className="custom-player"
                    />
                  </div>
                  <h1>
                    UP Police Radio Operator 2023 | UPP RO Target बैच |
                    Geography Industry & Transportation Practice Set
                  </h1>
                  <p>
                    By:{" "}
                    <span style={{ fontWeight: "600", color: "#000" }}>
                      Shekhar Sir
                    </span>
                  </p>
                </div>

                <div className="live_dpp">
                  <p className="live_dpp_title">DPP Shared with you</p>
                  <p style={{ border: "1px solid #e7e7e7" }}></p>
                  <div className="live_dpp_pdf">
                    <div className="dpp_notes_download">
                      <img src={pdficon} alt="pdficon" />
                      NCRT Lecture Notes
                      <img src={downloadpdf} alt="downloadpdf" />
                    </div>
                    <div className="dpp_notes_download">
                      <img src={pdficon} alt="pdficon" />
                      NCRT Lecture Notes
                      <img src={downloadpdf} alt="downloadpdf" />
                    </div>
                  </div>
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

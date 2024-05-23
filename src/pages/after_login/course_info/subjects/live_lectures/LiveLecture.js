import React, { useState, useContext, useEffect } from "react";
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
import CryptoJS from "crypto-js";
import { CoursesData } from "../../../../../context/courses/Courses";
import socket from "./sockets.js";
import { Button, TextField } from "@mui/material";
import CustomVideoPlayer from "./CustomVideoPlayer.js";
import VideoPlayer from "../../../../../components/VideoPlayer/VideoPlayer.js";
import { useNavigate } from "react-router-dom";
import LiveTabs from "./live_tabs/LiveTabs.js";
import { FaAngleUp } from "react-icons/fa";

const LiveLecture = ({ subjectData, from }) => {
  const navigate = useNavigate();
  if (!localStorage.getItem("isLoggedIn")) {
    navigate("/login");
  }

  const { batchSlug, hashId } = useParams();
  let secretKey = "SDCAMPUS";
  const bytes = CryptoJS.AES.decrypt(
    CryptoJS.enc.Base64.parse(hashId).toString(CryptoJS.enc.Utf8),
    secretKey
  );
  const Id = bytes.toString(CryptoJS.enc.Utf8);
  const {
    lectureDetails,
    getLectureById,
    lecturesOfBatch,
    getLecturesOfSubject,
  } = useContext(CoursesData);
  useEffect(() => {
    getLectureById(Id, batchSlug);
    getLecturesOfSubject(subjectData?.batchSlug, subjectData?.subjectId);
  }, []);
  const [isChatVisible, setChatVisible] = useState(false);

  const handleToggleChat = () => {
    setChatVisible((prevVisibility) => !prevVisibility);
  };

  const details = JSON.parse(localStorage.getItem("details"));
  const name = details?.name || details?.FullName;

  const [msg, setMsg] = useState("");
  const [messagelist, setMessageList] = useState([]);
  const [nameOfUser, setNameOfUser] = useState();
  const [IconIfUser, setIconIfUser] = useState("");
  const [isLiveFullScreen, setIsLiveFullScreen] = useState(false);
  // let roomId = 'livetesting115-05-2024-182919'
  let batchName = "Batch"
  let batchId = "BatchId"
  const joinRoom = () => {
    // const roomId = batchSlug;
    ;
    socket.emit("create", lectureDetails?.commonName);
  };
  useEffect(() => {
    if (lectureDetails?.commonName !== '')
      joinRoom();

  }, [lectureDetails]);
  const [newMessageScroll, setNewMessageScroll] = useState(0);
  const [count, setCount] = useState(0);

  const sendMessage = async (msgg) => {
    if (msg !== "") {
      setCount(count + 1);
      // const roomId = batchSlug;
      let roomId = lectureDetails?.commonName
      await socket.emit("send-message", msgg, name, roomId, details?.profilePhoto, lectureDetails?.batchDetails?.batchName, lectureDetails?.batchDetails?.id);
      setMsg("");
      if (count >= 7) setNewMessageScroll(50);
    }
  };

  const arrivalMessage = (message, name, userIconUrl, batchName, batchId) => {
    setMessageList((prev) => [
      ...prev,
      { message: message, name: name, icon: userIconUrl, batchName: batchName, batchId: batchId },
    ]);
  };
  console.log("Messages", messagelist)
  const recieveMessage = () => {
    socket.on("receive-message", (message, name, userIconUrl, batchName, batchId) => {
      console.log(message, name, userIconUrl, batchName, batchId);
      arrivalMessage(message, name, userIconUrl, batchName, batchId);
      setNameOfUser(name);
      setIconIfUser(userIconUrl);
    });
  };
  useEffect(() => {
    recieveMessage();
  }, [socket]);
  const handleChange = (e) => {
    if (e.target.value !== "") {
      setMsg(e.target.value);
    }
  };



  useEffect(() => {
    var elem = document.getElementById('chat-section');
    if (elem) { elem.scrollTop = elem.scrollHeight; }
    else {

    }
  }, [messagelist])

  return (
    <>
      {from !== 'after-login' && < Navbar />}
      <div className="livelecture_wrapper">
        <Wrapper>
          <div className="livelecture_container">
            <div className="livelecture_upper">
              <div className="live_left">
                <div className="left_upper">
                  {" "}
                  {/* <img src={liveImg} alt="Live Img" /> */}
                  <div className="video_payer_container" >
                    {" "}
                    {lectureDetails?.lectureType &&
                      lectureDetails?.LiveOrRecorded && (
                        <div className="live_video_player_container">
                          <VideoPlayer
                            link={lectureDetails?.link}
                            type="Recorded"
                            title={lectureDetails?.lectureTitle}
                          />
                          {/* <h1 className="lecture_title">
                            {lectureDetails?.lectureTitle}
                          </h1> */}
                        </div>
                      )}
                  </div>
                </div>
                <div className="resources_container">
                  <LiveTabs lectureDetails={lectureDetails} />
                </div>
              </div>
              <div className="live_right">
                {lectureDetails?.LiveOrRecorded == "Live" ? (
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

                    {isChatVisible ? < FaAngleDown className="live_icon" /> : <FaAngleUp className="live_icon" />}
                  </div>
                ) : (
                  <div className="live_dpp">
                    <p className="live_dpp_title">Resoures shared with you</p>
                    <p style={{ border: "1px solid #e7e7e7" }}></p>
                    {(lectureDetails?.material?.fileLoc ||
                      lectureDetails?.dpp?.fileLoc) ? (
                      <div className="recorded_dpp">
                        {lectureDetails?.material?.fileName && (
                          <div className="dpp_notes_download">
                            <img src={pdficon} alt="pdficon" />
                            <span className="pdf_name">
                              {" "}
                              {lectureDetails?.material?.fileName}
                            </span>

                            <img src={downloadpdf} alt="downloadpdf" />
                          </div>
                        )}
                        {lectureDetails?.dpp?.fileName && (
                          <div className="dpp_notes_download">
                            <img src={pdficon} alt="pdficon" />
                            <span className="pdf_name">
                              {" "}
                              {lectureDetails?.dpp?.fileName}
                            </span>

                            <img src={downloadpdf} alt="downloadpdf" />
                          </div>
                        )}
                      </div>) : <div className="live_dpp_pdf">

                      <div className="dpp_notes_download">
                        No Resources Available
                      </div>


                    </div>}

                  </div>
                )}

                {/* live chat box  */}

                {!isChatVisible && lectureDetails?.LiveOrRecorded == "Live" && (
                  <div className="chat-box">
                    <div className="inner_chat">
                      <div
                        id='chat-section'
                        style={{
                          overflowY: "scroll",
                          padding: "20px",
                          height: "40vh",
                          display: "flex",
                          flexDirection: "column",
                        }}
                      >
                        {messagelist?.map((item, index) => {
                          // console.log('Item', item)
                          // if (index % 2 == 0) {
                          return (
                            // <Stack
                            //   key={index}
                            //   direction="row"
                            //   alignItems="center"
                            //   justifyContent={name == item?.name ? "" : ""}
                            //   mb={2}
                            //   sx={{
                            //     width: "100%",
                            //     color: name == item?.name ? "green" : "",
                            //   }}
                            // >
                            //   <Avatar
                            //     src={item?.icon}
                            //     style={{ height: "30px", width: "30px" }}
                            //   />{" "}
                            //   &nbsp;
                            //   <h5 style={{ textAlign: "start" }}>
                            //     {item?.name} :{" "}
                            //   </h5>
                            //   <br /> &nbsp;
                            //   <span style={{ fontSize: "12px" }}>
                            //     {item?.message}
                            //   </span>
                            // </Stack>
                            <Stack
                              key={index}
                              direction="row"
                              alignItems="center"
                              justifyContent={name == item?.name ? "" : ""}
                              mb={2}
                              sx={{
                                width: "100%",
                                color: name == item?.name ? "green" : "",
                              }}
                            >

                              <div className="msg-box msg-box-youtube" style={{ position: 'relative', marginTop: '10px', maxWidth: '100%' }}>
                                <div className="from-to-box" style={{ color: name == item?.name ? "green" : "", }}>
                                  <Avatar
                                    src={item?.icon}
                                    style={{ height: "20px", width: "20px" }}
                                  /> {item?.name}
                                </div>
                                <p style={{ marginLeft: '30px', marginTop: '10px' }}>  {item?.message}</p>
                              </div>
                              {/* <Avatar
                              src={IconIfUser}
                              style={{ height: "30px", width: "30px" }}
                            />{" "}
                            &nbsp;
                            <h5 style={{ textAlign: "start" }}>
                              {item?.name}{name == item?.name ? "" : `(${item?.batchName})`} :{" "}
                            </h5>
                            <br /> &nbsp;
                            <span style={{ fontSize: "12px" }}>
                              {item?.message}
                            </span> */}
                            </Stack>
                          );
                          // } else {
                          //   return;
                          // }
                        })}
                      </div>
                      <p
                        style={{
                          border: "1px solid #e7e7e7",
                          marginTop: "1.5rem",
                        }}
                      ></p>

                      <div className="inner_chat_lower">
                        <Avatar alt="Remy Sharp" src={avatarimg} />
                        <div className="chat_input_box">
                          <input
                            type="text"
                            placeholder="Comment"
                            value={msg}
                            maxlength="200"
                            onChange={(e) => {
                              handleChange(e);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                sendMessage(msg);
                              }
                            }}
                          />
                          <LuSendHorizonal
                            className="send_icon"
                            onClick={() => sendMessage(msg)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* live chat box  */}
              </div>
            </div>

            {/* <div className="upcoming_lectures">
              <h2>Upcoming Lectures</h2>
              <LectureVideos
                lecturesOfBatch={lecturesOfBatch}
                batchSlug={subjectData?.batchSlug}
              />
            </div>

            <div className="previous_lectures">
              <h2>Previous Lectures</h2>
              <LectureVideos
                lecturesOfBatch={lecturesOfBatch}
                batchSlug={subjectData?.batchSlug}
              />
            </div> */}
          </div>
        </Wrapper>
      </div>
      {from !== 'after-login' && <Footer />}
    </>
  );
};

export default LiveLecture;

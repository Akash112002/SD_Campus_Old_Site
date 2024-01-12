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
import YoutubePlayer from "../../../../../components/Youtube_player/YoutubePlayer.js";

const LiveLecture = () => {
  const { batchSlug, hashId } = useParams();
  let secretKey = "SDCAMPUS";
  const bytes = CryptoJS.AES.decrypt(
    CryptoJS.enc.Base64.parse(hashId).toString(CryptoJS.enc.Utf8),
    secretKey
  );

  const youtubeVideoId = "A66TYFdz8YA";
  const Id = bytes.toString(CryptoJS.enc.Utf8);
  // console.log(hashId, batchSlug);
  const { lectureDetails, getLectureById } = useContext(CoursesData);
  useEffect(() => {
    getLectureById(Id, batchSlug);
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

  const joinRoom = () => {
    const roomId = batchSlug;

    socket.emit("create", roomId);
    // console.log('idr')
  };
  useEffect(() => {
    joinRoom();
    // console.log('Hello')s
  }, []);
  const [newMessageScroll, setNewMessageScroll] = useState(0);
  const [count, setCount] = useState(0);

  const sendMessage = async (msgg) => {
    // console.log('MESSAGE', msgg)
    if (msg !== "") {
      setCount(count + 1);
      const roomId = batchSlug;
      // console.log('line26', msgg)
      // console.log('Sending msg to backend', msgg)
      await socket.emit("send-message", msgg, name, roomId, "ICON");
      setMsg("");
      if (count >= 7) setNewMessageScroll(50);
    }
  };

  const arrivalMessage = (message, name, userIconUrl) => {
    // console.log('COMING', message, name)
    setMessageList((prev) => [
      ...prev,
      { message: message, name: name, icon: userIconUrl },
    ]);
  };

  const recieveMessage = () => {
    socket.on("receive-message", (message, name, userIconUrl) => {
      // console.log('line32', message)
      arrivalMessage(message, name, userIconUrl);
      setNameOfUser(name);
      setIconIfUser(userIconUrl);
      // console.log(message)
    });
  };
  useEffect(() => {
    recieveMessage();
  }, []);

  const handleChange = (e) => {
    // console.log(e.target.value)
    if (e.target.value !== "") {
      setMsg(e.target.value);
    }
  };

  // console.log("Message", messagelist)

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
                    {lectureDetails?.lectureType !== "APP" &&
                      lectureDetails?.LiveOrRecorded == "Live" && (
                        <div>
                          <span className="video_tag">Live</span>
                          <ReactPlayer
                            url={lectureDetails?.link}
                            width="98%"
                            height="100%"
                            controls
                            className="custom-player"
                          />
                        </div>
                      )}
                    {lectureDetails?.lectureType !== "APP" &&
                      lectureDetails?.LiveOrRecorded == "Recorded" && (
                        <div
                          style={{ position: "relative" }}
                          // onMouseEnter={() => {
                          //   setShowTag(true)
                          // }}
                          // onMouseLeave={() => {
                          //   setShowTag(false)
                          // }}
                        >
                          <span className="video_tag">Recorded</span>
                        {/* <iframe src="https://www.youtube.com/watch?v=DeT65f9vXyY" /> */}
                          <ReactPlayer

                          // url={lectureDetails?.link}
                          url='https://youtu.be/t0Q2otsqC4I?si=m42uAOr-sPplyE9H'
                          width="800px"
                          height="400px"
                          style={{ border: '1px solid lightgray', overflow: 'hidden', borderRadius: '5px' }}
                          controls
                          className="custom-player"
                          light={true}
                          playing={true}
                          config={{ youtube: { playerVars: { disablekb: 1 } } }}
                        />
                        {/* <CustomVideoPlayer /> */}
                        </div>
                      )}
                    {lectureDetails?.lectureType === "APP" &&
                      lectureDetails?.LiveOrRecorded == "Live" && (
                        <div>
                          <span className="video_tag">Live</span>
                        {/* <iframe src="https://www.youtube.com/watch?v=DeT65f9vXyY" /> */}
                          <ReactPlayer
                            // url={lectureDetails?.link}
                          url='https://youtu.be/t0Q2otsqC4I?si=m42uAOr-sPplyE9H'
                            width="98%"
                            height="100%"
                            controls
                            className="custom-player"
                          />
                        </div>
                      )}
                    {lectureDetails?.lectureType === "APP" &&
                      lectureDetails?.LiveOrRecorded == "Recorded" && (
                        <div>
                          <span className="video_tag">Recorded</span>
                          <ReactPlayer
                            url={lectureDetails?.link}
                            width="98%"
                            height="100%"
                            controls
                            className="custom-player"
                          />
                        {/* <CustomVideoPlayer /> */}                        </div>
                      )}
                  </div>
                  <h1>{lectureDetails?.lectureTitle}</h1>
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
                  {(lectureDetails?.material?.fileLoc ||
                    lectureDetails?.dpp?.fileLoc) && (
                    <div className="live_dpp_pdf">
                      {lectureDetails?.material?.fileName && (
                        <div className="dpp_notes_download">
                          <img src={pdficon} alt="pdficon" />
                          {lectureDetails?.material?.fileName}
                          <img src={downloadpdf} alt="downloadpdf" />
                        </div>
                      )}
                      {lectureDetails?.dpp?.fileName && (
                        <div className="dpp_notes_download">
                          <img src={pdficon} alt="pdficon" />
                          {lectureDetails?.dpp?.fileName}
                          <img src={downloadpdf} alt="downloadpdf" />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <div className="live_right">
                {lectureDetails?.LiveOrRecorded == "Live" && (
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
                )}

                {/* live chat box  */}

                {isChatVisible && lectureDetails?.LiveOrRecorded == "Live" && (
                  <div className="chat-box">
                    <div className="inner_chat">
                      {/* <Stack direction="column" spacing={3}>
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
                      </Stack> */}
                      <div
                        style={{
                          overflowY: "scroll",
                          padding: "20px",
                          height: "60vh",
                          display: "flex",
                          flexDirection: "column",
                        }}
                      >
                        {messagelist?.map((item, index) => {
                          // console.log(item)
                          // console.log
                          return (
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
                              <Avatar
                                src={IconIfUser}
                                style={{ height: "30px", width: "30px" }}
                              />{" "}
                              &nbsp;
                              <h5 style={{ textAlign: "start" }}>
                                {item?.name} :{" "}
                              </h5>
                              <br /> &nbsp;
                              <span style={{ fontSize: "12px" }}>
                                {item?.message}
                              </span>
                            </Stack>
                          );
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

            <div className="upcoming_lectures">
              <h2>Upcoming Lectures</h2>

              {/* <YoutubePlayer videoId={youtubeVideoId} /> */}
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

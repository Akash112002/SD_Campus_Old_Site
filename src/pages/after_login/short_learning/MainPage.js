import React, { useContext, useEffect, useRef, useState } from "react";
import "./MainPage.css";
import { IoEye } from "react-icons/io5";
import { IoMdHeartEmpty } from "react-icons/io";
import { IoMdHeart } from "react-icons/io";
import { FaRegComment } from "react-icons/fa";
import { PiShareFatLight } from "react-icons/pi";
import { MdBookmark, MdOutlineBookmarkBorder } from "react-icons/md";
import { BsThreeDots } from "react-icons/bs";
import { CoursesData } from "../../../context/courses/Courses";
import poster1 from "../../../assets/short-learning/video1.png";
import logo from "../../../assets/short-learning/learnLogo.png";
import NavBar from "../NavBar/NavBar";
import SideBar from "../../../components/Sidebar/SideBar";
import { useNavigate, useParams } from "react-router-dom";
import { useSwipeable } from "react-swipeable";
import MicroLearningPlayer from "../../../components/MicroLearningPlayer/MicroLearningPlayer";
import { ToastBar, Toaster } from "react-hot-toast";
import { HeadProvider, Title } from "react-head";
import { IoMdArrowRoundBack } from "react-icons/io";
import Stack from "@mui/material/Stack";
import { Skeleton } from "@mui/material";
import upIcon from "../../../assets/short-learning/shorts-up.svg";
import downIcon from "../../../assets/short-learning/shorts-down.svg";

const MainPage = () => {
  const {
    getShortVideos,
    shortVideosData,
    isSidebarExpanded,
    makeSaveOrUnsave,
  } = useContext(CoursesData);

  const { videoId } = useParams(); // Get the current video ID from the URL
  const navigate = useNavigate();
  const videoRefs = useRef([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (shortVideosData) {
      const index = shortVideosData?.shorts?.find(
        (video) => video.id == videoId
      );

      if (index) {
        shortVideosData?.shorts?.map((video, i) =>
          video.id == videoId ? setCurrentIndexNumber(i) : ""
        );

        setCurrentIndex(index?.id);
      } else {
        setCurrentIndex(shortVideosData?.shorts[0].id);
        setCurrentIndexNumber(0);
        // navigate(`/learning/micro-learning/${shortVideosData?.shorts[0].id}`); // Redirect to the first video if ID is invalid
      }
      setLoading(false);
    }
  }, [videoId, navigate, shortVideosData]);
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  useEffect(() => {
    if (isLoggedIn) {
      getShortVideos();
    } else {
      navigate(`/login?source=${window?.location?.href}`);
    }
  }, []);

  const [savedDetail, setSavedDetails] = useState({ id: "", state: false });
  useEffect(() => {
    if (shortVideosData) {
      let arr = shortVideosData.shorts?.map((i) => ({
        id: i.id,
        isSaved: i.isSaved,
      }));
      setSavedDetails(arr);
    }
  }, [shortVideosData]);

  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  const [currentIndex, setCurrentIndex] = useState(videoId ?? -1);
  const [currentIndexNumber, setCurrentIndexNumber] = useState(0);
  // console.log('Current', currentIndex, currentIndexNumber)

  // const handleSwipe = (direction) => {
  //     if (direction === "UP" && currentIndex < shortVideosData?.shorts?.length - 1) {
  //         const newIndex = currentIndex + 1;
  //         setCurrentIndex(newIndex);
  //         console.log('woker', `/learning/micro-learning/${shortVideosData?.shorts?[newIndex].id}`)
  //         navigate(`/learning/micro-learning/${shortVideosData?.shorts?[newIndex].id}`);
  //     } else if (direction === "DOWN" && currentIndex > 0) {
  //         const newIndex = currentIndex - 1;
  //         setCurrentIndex(newIndex);
  //         navigate(`/learning/micro-learning/${shortVideosData?.shorts?[newIndex].id}`);
  //     }
  // };

  // console.log(currentIndex)

  // Update URL when the index changes
  useEffect(() => {
    // navigate(`/learning/micro-learning/${currentIndex}`);
  }, [currentIndex, navigate]);

  // Handle swipe gestures
  const swipeHandlers = useSwipeable({
    onSwipedUp: () => {
      if (currentIndexNumber < shortVideosData?.shorts?.length - 1) {
        setCurrentIndexNumber((prevIndex) => prevIndex + 1);
        setCurrentIndex(shortVideosData?.shorts[currentIndexNumber + 1]?.id);
      }
    },
    onSwipedDown: () => {
      if (currentIndexNumber > 0) {
        setCurrentIndexNumber((prevIndex) => prevIndex - 1);
        setCurrentIndex(shortVideosData?.shorts[currentIndexNumber - 1]?.id);
      }
    },
    preventDefaultTouchmoveEvent: true,
    trackMouse: true, // Enable swipe gestures with mouse
  });

  // Lazy loading video when it comes into view
  const loadVideoOnView = (index) => {
    const videoElement = videoRefs.current[index];
    if (
      videoElement &&
      videoElement.getBoundingClientRect().top < window.innerHeight
    ) {
      videoElement.src = shortVideosData?.shorts[index].urls[2]?.src; // Set video src to start loading
    }
  };

  useEffect(() => {
    // Check visibility of the video each time currentIndex changes
    loadVideoOnView(currentIndexNumber);
  }, [currentIndex]);

  const containerRef = useRef(null);

  // useEffect(() => {
  //     const container = containerRef.current;
  //     if (container) {
  //         container.scrollTo({
  //             top: currentIndex * container.offsetHeight,
  //             behavior: "smooth",
  //         });
  //     }
  // }, [currentIndexNumber]);

  const [inViewData, setInViewData] = useState(false);

  useEffect(() => {
    if (inViewData) {
      console.log("inView", inViewData);
      // setCurrentIndexNumber
    }
  }, [inViewData]);

  return (
    <>
      <HeadProvider>
        <Title>Quick Learning - SD Campus </Title>
      </HeadProvider>
      <Toaster />
      <NavBar from="after-login" width={isSidebarExpanded ? 250 : 93} />
      <div>
        <SideBar />
        <div
          className={
            isSidebarExpanded
              ? "after-login-mid open-sidebar"
              : "after-login-mid closed-sidebar"
          }
          style={{ marginLeft: isSidebarExpanded ? "250px" : "100px" }}
        >
          <div className="main-wrapper">
            <div className="up-arrow-container">
              <img src={upIcon} alt="" />
            </div>
            <div className="main-container">
              {loading && (
                <div>
                  <Skeleton
                    variant="rectangular"
                    width={320}
                    height={600}
                    sx={{ borderRadius: "10px" }}
                  />

                  <div>
                    <div
                      style={{
                        display: "flex",
                        width: "100%",
                        alignItems: "center",
                        gap: "10px",
                        marginTop: "5px",
                      }}
                    >
                      <Skeleton variant="circular" width={40} height={40} />
                      <Skeleton
                        variant="text"
                        sx={{ fontSize: "1rem" }}
                        style={{ width: "100%" }}
                      />
                    </div>
                    <Skeleton variant="text" sx={{ fontSize: "1rem" }} />
                  </div>
                </div>
              )}
              {!loading &&
                shortVideosData?.shorts?.map((video, index) => (
                  <div className="learning-box" key={index}>
                    <div className="learning-box-left">
                      <div
                        className="learning-img-container"
                        style={{ marginTop: "2rem" }}
                      >
                        {" "}
                        <MicroLearningPlayer
                          from="feed"
                          setInViewData={setInViewData}
                          key={index}
                          currInd={{
                            ind: index,
                            show: index === currentIndexNumber,
                          }}
                          setCurrentIndex={setCurrentIndex}
                          setCurrentIndexNumber={setCurrentIndexNumber}
                          data={video}
                          src={video?.urls}
                          ref={(el) => (videoRefs.current[index] = el)}
                        />
                        {/* <img src={video.poster} alt="poster" /> */}
                        <div
                          className="black-shadow"
                          style={{ width: "360px" }}
                        ></div>
                        <div className="learnig-descrip">
                          <div
                            onClick={() => {
                              localStorage.setItem("index", 6);
                              navigate(
                                `/learning/learning-profile/${video?.channel?.id}`
                              );
                            }}
                          >
                            {" "}
                            <img src={video.channel.profile} />
                            <h2>{video.title}</h2>
                          </div>
                          <p>{video.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
            <div className="down-arrow-container">
              <img src={downIcon} alt="downicon" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MainPage;

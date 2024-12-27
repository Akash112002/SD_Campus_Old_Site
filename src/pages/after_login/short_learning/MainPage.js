import React, { useContext, useEffect, useRef, useState } from "react";
import "./MainPage.css";
import { CoursesData } from "../../../context/courses/Courses";
import NavBar from "../NavBar/NavBar";
import SideBar from "../../../components/Sidebar/SideBar";
import { useNavigate, useParams } from "react-router-dom";
import MicroLearningPlayer from "../../../components/MicroLearningPlayer/MicroLearningPlayer";
import { Toaster } from "react-hot-toast";
import { HeadProvider, Title } from "react-head";
import { Skeleton } from "@mui/material";
import upIcon from "../../../assets/short-learning/shorts-up.svg";
import downIcon from "../../../assets/short-learning/shorts-down.svg";
import ShortLearningPolicy from "./ShortLearningPolicy";
import { pushToDataLayer } from "../../../gtm/gtm";

const MainPage = () => {
  const { getShortVideos, shortVideosData, isSidebarExpanded } =
    useContext(CoursesData);

  const { videoId } = useParams();
  const navigate = useNavigate();
  const videoRefs = useRef([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1); // Track current page for infinite scroll
  const [isFetching, setIsFetching] = useState(false); // To prevent multiple simultaneous fetches
  const [savedDetail, setSavedDetails] = useState({ id: "", state: false }); // For saved details
  const [currentIndex, setCurrentIndex] = useState(videoId ?? -1); // Current video index
  const [currentIndexNumber, setCurrentIndexNumber] = useState(0); // Current index number for scrolling
  const [shortLearningPolicy, setShortLearningPrivacyPolicy] = useState(false); // Privacy policy state

  // Lazy load the videos when they are in view
  const loadVideoOnView = (index) => {
    const videoElement = videoRefs.current[index];
    if (
      videoElement &&
      videoElement.getBoundingClientRect().top < window.innerHeight
    ) {
      videoElement.src = shortVideosData?.shorts[index].urls[2]?.src; // Start loading video
    }
  };

  useEffect(() => {
    loadVideoOnView(currentIndexNumber);
  }, [currentIndex]);

  // Check if videoId exists and set the current index and load video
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
      }
      setLoading(false);
    }
  }, [videoId, navigate, shortVideosData]);

  const isLoggedIn = localStorage.getItem("isLoggedIn");

  useEffect(() => {
    if (isLoggedIn) {
      getShortVideos({ details: { page: currentPage, pageSize: 10 } }); // Fetch initial page
    } else {
      navigate(`/login?source=${window?.location?.href}`);
    }
  }, [isLoggedIn, currentPage]);

  // Handle scrolling to detect when we reach the bottom of the page
  const handleScroll = () => {
    const container = containerRef.current;
    if (!container) return;

    if (container.scrollTop + container.clientHeight >= container.scrollHeight - 50) {
      if (!isFetching) {
        setIsFetching(true);
        setCurrentPage((prevPage) => prevPage + 1); // Increment page for infinite scroll
      }
    }
  };

  const containerRef = useRef(null);

  // Fetch next page when the page changes
  useEffect(() => {
    if (isFetching) {
      getShortVideos({ details: { page: currentPage, pageSize: 10 } });
    }
  }, [currentPage, isFetching, getShortVideos]);

  useEffect(() => {
    if (isFetching && shortVideosData) {
      setIsFetching(false); // Reset fetching state when data is loaded
    }
  }, [shortVideosData]);

  // Handle prev and next navigation for videos
  const next = () => {
    const container = containerRef.current;
    if (
      !container ||
      currentIndexNumber >= shortVideosData?.shorts?.length - 1
    ) {
      return; // No more videos
    }

    const newIndex = currentIndexNumber + 1;
    setCurrentIndexNumber(newIndex);

    // Ensure smooth scroll by scrolling to the next position
    const scrollPosition = newIndex * container.offsetHeight;
    container.scrollTo({
      top: scrollPosition,
      behavior: "smooth", // Smooth scroll behavior
    });
  };

  const prev = () => {
    const container = containerRef.current;
    if (!container || currentIndexNumber <= 0) {
      return; // No more videos
    }

    const newIndex = currentIndexNumber - 1;
    setCurrentIndexNumber(newIndex);

    // Ensure smooth scroll by scrolling to the previous position
    const scrollPosition = newIndex * container.offsetHeight;
    container.scrollTo({
      top: scrollPosition,
      behavior: "smooth", // Smooth scroll behavior
    });
  };

  // Save details for each video when fetched
  useEffect(() => {
    if (shortVideosData) {
      let arr = shortVideosData.shorts?.map((i) => ({
        id: i.id,
        isSaved: i.isSaved,
      }));
      setSavedDetails(arr);
    }
  }, [shortVideosData]);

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
            <div
              className="up-arrow-container"
              onClick={() => {
                prev();
              }}
            >
              <img src={upIcon} alt="" />
            </div>
            <div
              className="main-container"
              ref={containerRef}
              onScroll={handleScroll}
            >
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

              <div>
                <ShortLearningPolicy
                  setShortLearningPrivacyPolicy={setShortLearningPrivacyPolicy}
                  shortLearningPolicy={shortLearningPolicy}
                />
              </div>
              {!loading &&
                shortVideosData?.shorts?.map((video, index) => (
                  <div className="learning-box" key={index}>
                    <div className="learning-box-left">
                      <div
                        className="learning-img-container"
                        style={{ marginTop: "2rem" }}
                      >
                        <MicroLearningPlayer
                          setShortLearningPrivacyPolicy={setShortLearningPrivacyPolicy}
                          shortLearningPolicy={shortLearningPolicy}
                          from="feed"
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
                        <div className="black-shadow"></div>
                        <div className="learnig-descrip">
                          <div
                            onClick={() => {
                              localStorage.setItem("index", 6);
                              pushToDataLayer({
                                ecommerce: null,
                              });
                              pushToDataLayer({
                                event: "short_channel_viewed",
                                isLoggedIn: localStorage?.getItem("isLoggedIn"),
                                channelId: video?.channel?.id
                              });
                              navigate(
                                `/learning/learning-profile/${video?.channel?.id}`
                              );
                            }}
                          >
                            <img
                              src={video?.channel?.profile}
                              alt="channel_logo"
                            />
                            <h2 style={{ fontSize: "0.9rem", width: "85%" }}>
                              {video?.channel?.name}
                            </h2>
                          </div>

                          <div
                            dangerouslySetInnerHTML={{
                              __html: video.description,
                            }}
                            style={{ fontSize: "0.8rem", width: "85%" }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              {isFetching && <div>Loading more videos...</div>}
            </div>
            <div
              className="down-arrow-container"
              onClick={() => {
                next();
              }}
            >
              <img src={downIcon} alt="downicon" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MainPage;

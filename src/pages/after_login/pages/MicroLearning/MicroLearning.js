import { useContext, useEffect, useRef, useState } from "react";
import SideBar from "../../../../components/Sidebar/SideBar";
// import CourseDetails from "../../../course_details/CourseDetails"
import NavBar from "../../NavBar/NavBar";
import { CoursesData } from "../../../../context/courses/Courses";
import { useNavigate, useParams } from "react-router-dom";
import MicroLearningPlayer from "../../../../components/MicroLearningPlayer/MicroLearningPlayer";

import { useSwipeable } from "react-swipeable";


const videoData = [
    { id: 0, src: "https://www.w3schools.com/html/mov_bbb.mp4" },
    { id: 1, src: "https://www.w3schools.com/html/movie.mp4" },
    { id: 2, src: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4" },
    { id: 3, src: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4" },
    { id: 4, src: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4" },
    { id: 5, src: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4" },
    { id: 6, src: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4" },
];

const MicroLearning = () => {
    const {
        isSidebarExpanded,
        getTodayClasses,
    } = useContext(CoursesData);

    const { videoId } = useParams(); // Get the current video ID from the URL
    const navigate = useNavigate();
    const videoRefs = useRef([]);


    useEffect(() => {
        const index = videoData.findIndex((video) => video.id == videoId);
        if (index !== -1) {
            setCurrentIndex(index);
        } else {
            navigate(`/learning/micro-learning/${videoData[0].id}`); // Redirect to the first video if ID is invalid
        }
    }, [videoId, navigate]);
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    useEffect(() => {
        if (isLoggedIn) {
            //Today Classes
            getTodayClasses();
        } else {
            navigate(`/login?source=${window?.location?.href}`);
        }
    }, []);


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
    const [currentIndex, setCurrentIndex] = useState(parseInt(videoId));


    // const handleSwipe = (direction) => {
    //     if (direction === "UP" && currentIndex < videoData.length - 1) {
    //         const newIndex = currentIndex + 1;
    //         setCurrentIndex(newIndex);
    //         console.log('woker', `/learning/micro-learning/${videoData[newIndex].id}`)
    //         navigate(`/learning/micro-learning/${videoData[newIndex].id}`);
    //     } else if (direction === "DOWN" && currentIndex > 0) {
    //         const newIndex = currentIndex - 1;
    //         setCurrentIndex(newIndex);
    //         navigate(`/learning/micro-learning/${videoData[newIndex].id}`);
    //     }
    // };

    // console.log(currentIndex)


    // Update URL when the index changes
    useEffect(() => {
        navigate(`/learning/micro-learning/${videoData[currentIndex].id}`);
    }, [currentIndex, navigate]);

    // Handle swipe gestures
    const swipeHandlers = useSwipeable({
        onSwipedUp: () => {
            if (currentIndex < videoData.length - 1) {
                setCurrentIndex((prevIndex) => prevIndex + 1);
            }
        },
        onSwipedDown: () => {
            if (currentIndex > 0) {
                setCurrentIndex((prevIndex) => prevIndex - 1);
            }
        },
        preventDefaultTouchmoveEvent: true,
        trackMouse: true, // Enable swipe gestures with mouse
    });

    // Lazy loading video when it comes into view
    const loadVideoOnView = (index) => {
        const videoElement = videoRefs.current[index];
        if (videoElement && videoElement.getBoundingClientRect().top < window.innerHeight) {
            videoElement.src = videoData[index].src; // Set video src to start loading
        }
    };

    useEffect(() => {
        // Check visibility of the video each time currentIndex changes
        loadVideoOnView(currentIndex);
    }, [currentIndex]);


    return (
        <>
            <>

                {/* <NavBar from="after-login" width={isSidebarExpanded ? 250 : 93} /> */}


                {/* <div>

                    <SideBar />
                    <div
                        className={
                            isSidebarExpanded
                                ? "after-login-mid open-sidebar"
                                : "after-login-mid closed-sidebar"
                        }
                        style={{ marginLeft: isSidebarExpanded ? "250px" : "100px" }}
                    >
                        <div style={{ padding: (isSidebarExpanded && !isSmallScreen) && "0rem 7rem" }}> */}

                <div>
                    <div
                        {...swipeHandlers}
                        style={{
                            // height: "70vh",

                            padding: '20px 0',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            width: '100%',
                            // width: "100vw",
                            // overflow: "scroll",
                            overflow: 'hidden',
                            position: "relative",
                            height: '100vh'



                        }}
                    >
                        {videoData.map((video, index) => (
                            <div
                                key={video.id}
                                style={{
                                    marginBottom: '30px',
                                    // display: index === currentIndex ? "block" : "none",
                                    position: "absolute",
                                    top: `${(index - currentIndex) * 75 + ((index - currentIndex) !== 0 ? 10 : 10)}vh`,
                                    left: '40%',
                                    height: "70vh",
                                    width: "100vw",
                                    transform: `scale(${index === currentIndex ? 1 : 0.9})`,
                                    zIndex: index === currentIndex ? 10 : 5,
                                    transition: "top 0.3s, transform 0.3s",
                                    opacity: index === currentIndex ? 1 : 0.7,
                                    // height: "100vh",
                                    maxWidth: "350px",
                                    borderRadius: '30px'
                                }}
                            >
                                <MicroLearningPlayer src={video.src} ref={(el) => videoRefs.current[index] = el} />
                            </div>
                        ))}
                    </div>
                </div>
                {/* </div>
                    </div>
                </div> */}
            </>
        </>
    );
};
export default MicroLearning;

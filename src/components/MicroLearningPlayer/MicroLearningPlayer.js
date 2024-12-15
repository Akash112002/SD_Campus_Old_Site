import React, { useRef, useEffect, useState, useContext } from "react";
import { useInView } from "react-intersection-observer";
import './MicroLearningPlayer.css'
import { HiSpeakerWave, HiSpeakerXMark } from "react-icons/hi2";
import { FaPlay } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { IoEye } from "react-icons/io5";
import { IoMdHeartEmpty } from "react-icons/io";
import { IoMdHeart } from "react-icons/io";
import { FaRegComment } from "react-icons/fa";
import { PiShareFatLight } from "react-icons/pi";
import { MdBookmark, MdOutlineBookmarkBorder } from "react-icons/md";
import { BsThreeDots } from "react-icons/bs";
import { CoursesData } from "../../context/courses/Courses";
import toast from "react-hot-toast";
import {
    FacebookShareButton,
    TwitterShareButton,
    WhatsappShareButton,
} from "react-share";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CancelIcon from "@mui/icons-material/Cancel";
import { FaFacebookSquare } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { FaWhatsappSquare } from "react-icons/fa";





const MicroLearningPlayer = ({ src, data, from, currentIndex, setCurrentIndexNumber, currInd, setInViewData }, ref) => {

    const navigate = useNavigate()



    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(false);
    const videoRef = useRef(null);
    const [reff, inView] = useInView({
        threshold: 0.6, // Play video when at least 50% visible
    });


    //share
    const [showShareModal, setShowShareModal] = useState(false);
    const [showShareModalLink, setShowShareModalLink] = useState({ url: '', title: '', id: '' });





    const {
        makeSaveOrUnsave,
        likeOrRemoveLikeOfShort
    } = useContext(CoursesData);

    //save or unsave short
    const handleSaveOrUnsave = (id) => {

        makeSaveOrUnsave({ shortId: id, from })
    }
    //save or unsave short
    const handleLikeOrRemoveLikeOfShort = (id) => {


        likeOrRemoveLikeOfShort({ shortId: id, from: from })
    }




    useEffect(() => {

        if (videoRef.current) {
            if (inView) {

                if (currInd?.show) {
                    setInViewData({ data: data, currInd: currInd.ind })
                    // setCurrentIndex(data?.id)
                    // setCurrentIndexNumber(currInd.ind)
                }
                videoRef.current.play().catch((error) => {
                    console.error("Video play error:", error);
                });
                setIsPlaying(true)
            } else {
                videoRef.current.pause();

                setIsPlaying(false)

            }
        }
    }, [inView]);
    useEffect(() => {
        if (isPlaying) {
            // setCurrentIndex(data?.id)
            // setCurrentIndexNumber(key)
        }
    }, [isPlaying])
    const handleVideoClick = () => {
        const videoElement = videoRef.current;
        if (videoElement) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoElement.play().catch((error) => {
                    console.error("Video play error:", error);
                });

            }
            setIsPlaying(!isPlaying);
        }
    };

    // Handle mute/unmute toggle
    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    useEffect(() => {
        if (ref && ref.current) {
            ref.current.src = ''; // Prevent loading of video until it is in view
        }
    }, [ref]);




    const [videoUrl, setVideoUrl] = useState(src[0]?.url); // Default to 360p

    const measureInternetSpeed = async () => {
        const testFileUrl = "https://ipv4.download.thinkbroadband.com/1MB.zip"; // Public test file URL
        try {
            const startTime = performance.now();
            const response = await fetch(testFileUrl, { method: "GET" });

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            const endTime = performance.now();
            const fileSizeInBytes = parseInt(response.headers.get("content-length") || "1000000", 10); // Fallback to 1 MB
            const durationInSeconds = (endTime - startTime) / 1000;
            const speedInMbps = (fileSizeInBytes * 8) / (1024 * 1024 * durationInSeconds); // Convert to Mbps
            return speedInMbps;
        } catch (error) {
            console.error("Failed to measure internet speed:", error.message);
            return 1; // Default to low speed for fallback
        }
    };

    const getVideoUrlForSpeed = (speedInMbps) => {
        const videoResolutions = [
            { resolution: "144p", minSpeed: 0 },
            { resolution: "360p", minSpeed: 1 },
            { resolution: "720p", minSpeed: 3 },
            { resolution: "1080p", minSpeed: 5 },
        ];

        const selectedResolution = videoResolutions
            .reverse()
            .find((res) => speedInMbps >= res.minSpeed);

        return selectedResolution?.resolution || "144p";
    };
    useEffect(() => {
        const fetchAndSetVideoUrl = async () => {
            const speedInMbps = await measureInternetSpeed();
            const selectedResolution = getVideoUrlForSpeed(speedInMbps || 1); // Fallback to lowest resolution
            let res = src?.find(i => i.label == selectedResolution)
            setVideoUrl(res.url)
        };
        fetchAndSetVideoUrl();
    }, []);


    return (
        <>


            <div
                ref={reff}
                style={{
                    height: "83vh",

                    position: "relative",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: '10px',
                    // background: 'black'
                }}
            >
                <div style={{ width: '360px', position: 'relative' }}>
                    <video
                        ref={videoRef}
                        src={videoUrl}
                        style={{
                            height: "100%",
                            width: "100%",
                            objectFit: "contain",
                            borderRadius: '10px'
                        }}
                        muted={isMuted}
                        loop
                        playsInline
                        onClick={handleVideoClick}
                    />
                    {/* Pause/Play Icon */}
                    {!isPlaying && (
                        <div
                            style={{
                                position: "absolute",
                                color: "white",
                                fontSize: "50px",
                                backgroundColor: "rgba(0, 0, 0, 0.5)",
                                borderRadius: "50%",
                                padding: "20px",
                                cursor: "pointer",
                                // zIndex: '20',
                                top: '40%',
                                right: '40%',
                                width: '70px',
                                height: '70px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                animation: "fadeInOut 0.3s ease-in-out",
                            }}
                            onClick={handleVideoClick}
                        >
                            <FaPlay />
                        </div>
                    )}

                    {/* Top-right sound toggle */}
                    <div
                        style={{
                            position: "absolute",
                            top: 20,
                            right: 20,
                            background: "rgba(0, 0, 0, 0.5)",
                            borderRadius: "50%",
                            padding: "10px",
                            cursor: "pointer",
                        }}
                        onClick={toggleMute}
                    >
                        <span style={{ color: "white", fontSize: "20px" }}>
                            {isMuted ? <HiSpeakerXMark /> : <HiSpeakerWave />}
                        </span>
                    </div>

                    <div
                        style={{
                            position: "absolute",
                            bottom: 30,
                            right: 20,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                        }}
                    >

                    </div>
                </div>



                <div className="learning-box-right">

                    <div>
                        {" "}
                        <IoEye className="micro-learning-icon" />
                        <p>{data?.views}</p>
                    </div>

                    <div>
                        {" "}
                        {data?.isLiked ? <IoMdHeart className="micro-learning-icon" onClick={() => handleLikeOrRemoveLikeOfShort(data?.id)} /> : <IoMdHeartEmpty onClick={() => handleLikeOrRemoveLikeOfShort(data?.id)} className="micro-learning-icon" />}
                        <p>{data?.likes}</p>
                    </div>

                    <div>
                        {" "}
                        <FaRegComment className="micro-learning-icon" />
                        <p>{data?.commentCounts}</p>
                    </div>

                    <div>
                        {" "}
                        <PiShareFatLight className="micro-learning-icon" onClick={() => {
                            if (!showShareModal) {
                                setShowShareModal(true);
                                setShowShareModalLink({ url: data?.shareLink?.link, title: data?.shareLink?.text, id: data?.id })
                            }
                            else {
                                setShowShareModal(false)
                                setShowShareModalLink({ url: '', title: '', id: '' })
                            }
                        }} />
                        <p>{data?.shareCount}</p>
                    </div>

                    {showShareModal && data.id == showShareModalLink?.id && (
                        <div className="share_modal" style={{}}>
                            <CancelIcon
                                className="share_modal_cancel"
                                onClick={() => {
                                    setShowShareModal(false);
                                }}
                            />
                            {/* <div className="text_share_modal">{showShareModalLink}</div> */}
                            <div className="share_platforms">
                                <div>
                                    {" "}
                                    <WhatsappShareButton
                                        url={showShareModalLink?.url}
                                        title={showShareModalLink?.title}
                                        separator="Download Now : "
                                        className="Demo__some-network__share-button"
                                    >
                                        <FaWhatsappSquare className="link_share_icon share_wp" />{" "}
                                        Whatsapp
                                    </WhatsappShareButton>
                                </div>
                                <div>
                                    {" "}
                                    <TwitterShareButton
                                        url={showShareModalLink?.url}
                                        title={showShareModalLink?.title}
                                        separator=":"
                                        className="Demo__some-network__share-button"
                                    >
                                        <RiTwitterXFill className="link_share_icon " />{" "}
                                        Twitter
                                    </TwitterShareButton>
                                </div>
                                <div>
                                    {" "}
                                    <FacebookShareButton
                                        url={showShareModalLink?.url}
                                        title={showShareModalLink?.title}
                                        separator=":"
                                        className="Demo__some-network__share-button"
                                    >
                                        <FaFacebookSquare className="link_share_icon  share_fb" />{" "}
                                        Facebook
                                    </FacebookShareButton>
                                </div>
                                <div>
                                    {" "}
                                    Copy Link
                                    <ContentCopyIcon
                                        className="refer_icon refer_copy_icon"
                                        onClick={() => {
                                            navigator.clipboard.writeText(
                                                showShareModalLink?.url
                                            );
                                            toast.dismiss();
                                            toast.success("Copied");
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    <div
                        onClick={() => {
                            // navigate("/learning/saved-post/10");
                        }}
                    >
                        {" "}
                        {data?.isSaved ? <MdBookmark onClick={() => handleSaveOrUnsave(data?.id)} className="micro-learning-icon" /> : <MdOutlineBookmarkBorder onClick={() => handleSaveOrUnsave(data?.id)} className="micro-learning-icon" />}
                        <p>Save</p>
                    </div>
                    <div>
                        {" "}
                        <BsThreeDots className="micro-learning-icon" onClick={() => {
                            navigate("/learning/saved-post/10");
                        }} />
                    </div>
                </div>
            </div>
        </>
    )
}

export default MicroLearningPlayer
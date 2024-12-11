import React, { useRef, useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

import './MicroLearningPlayer.css'




const MicroLearningPlayer = ({ src, data, setCurrentIndex, setCurrentIndexNumber, currInd, setInViewData }, ref) => {

    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(false);
    const videoRef = useRef(null);
    const [reff, inView] = useInView({
        threshold: 0.6, // Play video when at least 50% visible
    });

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
        <div
            ref={reff}
            style={{
                height: "75vh",
                // width: "20%",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: '10px',
                background: 'black'
            }}
        >
            <video
                ref={videoRef}
                src={videoUrl}
                style={{
                    height: "100%",
                    width: "100%",
                    objectFit: "contain",
                    // borderRadius: '10px'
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
                        animation: "fadeInOut 0.3s ease-in-out",
                    }}
                    onClick={handleVideoClick}
                >
                    ▶️
                </div>
            )}
            <div
                style={{
                    position: "absolute",
                    bottom: 30,
                    left: 20,
                    color: "white",
                }}
            >
                <h4 style={{ margin: 0 }}>{data?.title}</h4>
                <p style={{ margin: 0 }}>{data?.description} </p>
            </div>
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
                    {isMuted ? "🔇" : "🔊"}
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
                <button style={{ marginBottom: 10, background: "none", border: "none", color: "white" }}>{data?.views} 👁️</button>
                <button style={{ marginBottom: 10, background: "none", border: "none", color: "white" }}>{data?.likes} {data?.isLiked ? '❤️' : '♡'}</button>
                <button style={{ marginBottom: 10, background: "none", border: "none", color: "white" }}>{data?.commenCount}💬</button>
                <button style={{ background: "none", border: "none", color: "white" }}>{data?.shareCount}🔗</button>
            </div>
        </div>
    )
}

export default MicroLearningPlayer
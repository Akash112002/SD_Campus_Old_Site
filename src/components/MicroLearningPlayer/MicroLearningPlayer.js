import React, { useRef, useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

import './MicroLearningPlayer.css'

const MicroLearningPlayer = ({ src }, ref) => {

    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(true);
    const videoRef = useRef(null);
    const [reff, inView] = useInView({
        threshold: 0.6, // Play video when at least 50% visible
    });

    useEffect(() => {
        if (videoRef.current) {
            if (inView) {
                videoRef.current.play();
                setIsPlaying(true)
            } else {
                videoRef.current.pause();
                setIsPlaying(false)
            }
        }
    }, [inView]);
    const handleVideoClick = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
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
            }}
        >
            <video
                ref={videoRef}
                src={src}
                style={{
                    height: "100%",
                    width: "100%",
                    objectFit: "cover",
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
                <h4 style={{ margin: 0 }}>caption</h4>
                <p style={{ margin: 0 }}>2 likes</p>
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
                <button style={{ marginBottom: 10, background: "none", border: "none", color: "white" }}>❤️</button>
                <button style={{ marginBottom: 10, background: "none", border: "none", color: "white" }}>💬</button>
                <button style={{ background: "none", border: "none", color: "white" }}>🔗</button>
            </div>
        </div>
    )
}

export default MicroLearningPlayer
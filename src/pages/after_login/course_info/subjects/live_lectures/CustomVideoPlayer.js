// CustomVideoPlayer.js
import React, { useState } from 'react';
import YouTube from 'react-youtube';
import './CustomVideoPlayer.css';

const CustomVideoPlayer = () => {
    const [playing, setPlaying] = useState(false);
    const [volume, setVolume] = useState(100);
    const [speed, setSpeed] = useState(1);

    const opts = {
        height: '360',
        width: '640',
        playerVars: {
            modestbranding: 1,
        },
    };

    const handlePlayPause = () => {
        setPlaying(!playing);
    };

    const handleVolumeChange = (e) => {
        setVolume(e.target.value);
    };

    const handleSpeedChange = (e) => {
        setSpeed(e.target.value);
    };

    return (
        <div className="custom-video-player-container">
            <YouTube
                videoId="t0Q2otsqC4I?si=qrJW11_6KOXTmTRh"
                opts={opts}
                onReady={(event) => {
                    // Access to player in all event handlers via event.target
                    event.target.setVolume(volume);
                    event.target.setPlaybackRate(speed);
                }}
                onPause={() => setPlaying(false)}
                onPlay={() => setPlaying(true)}
                onEnd={() => setPlaying(false)}
                onStateChange={(event) => {
                    if (event.data === 0) {
                        // Video ended
                        setPlaying(false);
                    }
                }}
            />
            <div className="custom-controls-container">
                <button onClick={handlePlayPause}>
                    {playing ? 'Pause' : 'Play'}
                </button>
                <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={volume}
                    onChange={handleVolumeChange}
                />
                <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    value={speed}
                    onChange={handleSpeedChange}
                />
            </div>
        </div>
    );
};

export default CustomVideoPlayer;

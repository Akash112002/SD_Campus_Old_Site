import React, { useEffect, useState } from "react";
import ReactPlayer from "react-player";

const ChunkedVideoPlayer = ({ videoApiUrl }) => {
    const [videoUrl, setVideoUrl] = useState(null);



    useEffect(() => {
        const fetchVideoInChunks = async () => {
            try {
                const response = await fetch('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4');
                if (!response.ok) {
                    throw new Error("Failed to fetch video");
                }


                const reader = response.body.getReader();
                const stream = new ReadableStream({
                    start(controller) {
                        function push() {
                            reader.read().then(({ done, value }) => {
                                if (done) {
                                    controller.close();
                                    return;
                                }
                                controller.enqueue(value);
                                push();
                            });
                        }
                        push();
                    },
                });

                const blob = await new Response(stream).blob();
                const blobUrl = URL.createObjectURL(blob);
                setVideoUrl(blobUrl);
            } catch (error) {
                console.error("Error loading video in chunks:", error);
            }
        };

        fetchVideoInChunks();
    }, [videoApiUrl]);

    console.log(videoUrl)
    return (
        <div>
            {videoUrl ? (
                <ReactPlayer url={videoUrl} controls width="100%" height="100%" />
            ) : (
                <p>Loading video...</p>
            )}
        </div>
    );
};

export default ChunkedVideoPlayer;

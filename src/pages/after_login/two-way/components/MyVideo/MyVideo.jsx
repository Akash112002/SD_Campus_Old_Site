//imports
import { useState } from 'react';
import './MyVideo.css'
import Draggable from 'react-draggable';

const MyVideo = ({ isProduceStart }) => {

    const [isPipOn, setIsPipOn] = useState(false)

    const handleClick = async (id) => {
        const videoRef = document.getElementById(id)

        // if (!videoRef.current) return;

        console.log('VideoRef', document)
        console.log('VideoRef', document.pictureInPictureElement)
        try {

            if (document.current !== document.pictureInPictureElement) {

                await videoRef.requestPictureInPicture();
            } else {
                await document.exitPictureInPicture();
            }
        } catch (err) {
            console.log(err);
        }
    };
    const handleClosePip = async (id) => {
        const videoRef = document.getElementById(id)

        // if (!videoRef.current) return;

        // console.log('VideoRef', document.current)
        // console.log('VideoRef', document.pictureInPictureElement)
        try {

            await document.exitPictureInPicture();

        } catch (err) {
            console.log(err);
        }
    };

    return (<>
        <Draggable>
            <div className='my-video-parent' style={{ display: !isProduceStart ? 'none' : '' }}>
                <button onClick={() => { handleClick('myVideo') }}>Pip</button>
                <button onClick={() => { handleClosePip('myVideo') }}>Exit</button>
                <button onClick={() => { document?.getElementById('stop-produce')?.click() }}>Stop Produce</button>
                <video id='myVideo' autoPlay ></video>
            </div>
        </Draggable>
    </>)
}
export default MyVideo
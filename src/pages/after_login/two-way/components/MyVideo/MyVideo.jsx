//imports
import { useState } from 'react';
import './MyVideo.css'
import Draggable from 'react-draggable';
import PictureInPictureAltIcon from '@mui/icons-material/PictureInPictureAlt';
import PictureInPictureIcon from '@mui/icons-material/PictureInPicture';
import CloseIcon from '@mui/icons-material/Close';
import DragHandleIcon from '@mui/icons-material/DragHandle';

const MyVideo = ({ isProduceStart }) => {

    const [isPipOn, setIsPipOn] = useState(false)

    const handleClick = async (id) => {
        const videoRef = document.getElementById(id)

        // if (!videoRef.current) return;

        console.log('VideoRef', document)
        console.log('VideoRef', document.pictureInPictureElement)
        try {

            if (document.current !== document.pictureInPictureElement) {
                setIsPipOn(true)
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
            setIsPipOn(false)
            await document.exitPictureInPicture();

        } catch (err) {
            console.log(err);
        }
    };

    return (<>
        <Draggable>
            <div className='my-video-parent' style={{ display: !isProduceStart ? 'none' : '' }}>
                {!isPipOn ? <button className='pip-my-video' onClick={() => { handleClick('myVideo') }} ><PictureInPictureIcon style={{ color: 'white' }} /></button> :
                    <button className='pip-exit-my-video' onClick={() => { handleClosePip('myVideo') }} ><PictureInPictureAltIcon style={{ color: 'white' }} /></button>}
                <button className='stop-my-video' onClick={() => { document?.getElementById('stop-produce')?.click() }}><CloseIcon style={{ color: 'white' }} /></button>
                <button className='drag' onClick={() => { document?.getElementById('stop-produce')?.click() }}><DragHandleIcon style={{ color: 'white' }} /></button>
                <video id='myVideo' autoPlay ></video>
            </div>
        </Draggable >
    </>)
}
export default MyVideo
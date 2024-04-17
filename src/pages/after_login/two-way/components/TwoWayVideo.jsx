//imports
import './TwoWayVideo.css'

const TwoWayVideo = () => {

    return (
        <>
            <div className='video-container'>
                <video id="localVideo" autoPlay controls className="video" muted style={{ minWidth: "90%", maxWidth: "100%", height: '400px', right: '50px', bottom: '25%' }}></video>
            </div>
        </>
    )
}

export default TwoWayVideo
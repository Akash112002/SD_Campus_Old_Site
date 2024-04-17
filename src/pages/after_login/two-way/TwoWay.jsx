
//components
import { io } from "socket.io-client";
import TwoWayVideo from "./components/TwoWayVideo"
import { useEffect, useState } from "react";
import { Device } from 'mediasoup-client';
import toast from "react-hot-toast";


let dayjs = require("dayjs");


//Socket Connection with mediasoup
const socket = io.connect('http://localhost:3003/mediasoup', { transports: ['websocket'] });
console.log('Socket==>', socket)


const TwoWay = () => {


    //params
    let params = {
        kind: "video",
        rtpParameters:
        {
            mid: "1",
            codecs:
                [
                    {
                        mimeType: "video/VP8",
                        payloadType: 101,
                        clockRate: 90000,
                        rtcpFeedback:
                            [
                                { type: "nack" },
                                { type: "nack", parameter: "pli" },
                                { type: "ccm", parameter: "fir" },
                                { type: "goog-remb" }
                            ]
                    },
                    {
                        mimeType: "video/rtx",
                        payloadType: 102,
                        clockRate: 90000,
                        parameters: { apt: 101 }
                    }
                ],
            headerExtensions:
                [
                    {
                        id: 2,
                        uri: "urn:ietf:params:rtp-hdrext:sdes:mid"
                    },
                    {
                        id: 3,
                        uri: "urn:ietf:params:rtp-hdrext:sdes:rtp-stream-id"
                    },
                    {
                        id: 5,
                        uri: "urn:3gpp:video-orientation"
                    },
                    {
                        id: 6,
                        uri: "http://www.webrtc.org/experiments/rtp-hdrext/abs-send-time"
                    }
                ],
            encodings:
                [
                    { rid: "r0", active: true, maxBitrate: 100000 },
                    { rid: "r1", active: true, maxBitrate: 300000 },
                    { rid: "r2", active: true, maxBitrate: 900000 }
                ],
            rtcp:
            {
                cname: "Zjhd656aqfoo"
            }
        }
    }

    //variables
    let rtpCapabilities
    let device
    let audioParams;
    let videoParams = { params };
    let localVideo
    let streamOfUser;





    //getting lecture/room details
    const [allLecture, setAllLecture] = useState([])
    const getLeture = async () => {

        const token = localStorage.getItem('token')
        const fullResponse = await fetch(

            `${process.env.REACT_APP_PRODUCTION_LIVE_URL}/adminPanel/getLecturesOfSubject?subjectId=6516a654955b5c9f71c99365&batchId=655afa65b3cfc50b49d035cc`,

            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    authorization: `Bearer ${token}`,
                },
            }
        );
        const responseJson = await fullResponse.json();
        if (responseJson.status) {

            setAllLecture(responseJson)
        } else {
            toast.error('No Lectures for Today')
        }
        console.log('Response=>', responseJson)
    }
    useEffect(() => {
        getLeture()
    }, [])


    //getting local stream
    useEffect(() => {
        socket.on('connection-success', ({ socketId }) => {


        })
        joinRoom()
        // getLocalStream()
    }, [])
    const getLocalStream = () => {
        navigator.mediaDevices.getUserMedia({
            audio: true,
            video: {

                aspectRatio: 1.77777777778
            },

        })
            .then(streamSuccess)
            .catch(error => {
                console.log('stream error   ')
                console.log(error.message)
            })
    }
    const streamSuccess = (stream) => {

        streamOfUser = stream
        localVideo = document.getElementById('localVideo').srcObject = stream

        localVideo.srcObject = stream

        audioParams = { track: stream.getAudioTracks()[0], ...audioParams };
        videoParams = { track: stream.getVideoTracks()[0], ...videoParams };

        // joinRoom()
    }

    const joinRoom = () => {


        // socket.emit('joinRoom', { roomName: roomsFromPanel, lectures: lectureFromPanel, lectureTitle: lectureFromPanel[0]?.lectureTitle, batch: batchNames, mentor: mentor, role: 'Admin', name: name, isAdmin: true, adminId: socket.id }, (data) => {
        //     rtpCapabilities = data.rtpCapabilities

        //     createDevice()
        // })

    }

    const createDevice = async () => {
        try {



            device = new Device();

            // https://mediasoup.org/documentation/v3/mediasoup-client/api/#device-load
            // Loads the device with RTP capabilities of the Router (server side)
            await device.load({
                // see getRtpCapabilities() below
                routerRtpCapabilities: rtpCapabilities
            })


            // once the device loads, create transport
            // createSendTransport()

        } catch (error) {
            console.log(error)
            if (error.name === 'UnsupportedError')
                console.warn('browser not supported')
        }
    }
    const curr_date = dayjs().format('DD-MM-YYYY HH:mm:ss');


    console.log('Today Date=>', curr_date)

    return (
        <>
            <TwoWayVideo />



            {/* demo */}
            <ul>

                {allLecture?.data?.length > 0 && allLecture?.data?.filter(i => curr_date?.split(' ')[0] == i?.starting_date?.split(' ')[0])?.map((item, index) => {
                    return (<li>
                        {item?.lecture_title}
                        <button onClick={() => console.log('Details', item)}>Start</button>
                    </li>)
                })}

            </ul>

        </>
    )
}

export default TwoWay
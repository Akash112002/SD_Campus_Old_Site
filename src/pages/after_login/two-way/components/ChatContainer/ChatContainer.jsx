//imports
import { useEffect, useState } from 'react'
import './ChatContainer.css'
import SendIcon from '@mui/icons-material/Send';
import toast, { Toaster } from 'react-hot-toast';
import { Typography } from '@mui/material';
import { Leaderboard } from '@mui/icons-material';

import { MdChatBubbleOutline } from "react-icons/md";
import { MdOutlineLiveHelp } from "react-icons/md";
import { MdOutlineAlignVerticalBottom } from "react-icons/md";
import { MdOutlineEmojiEmotions } from "react-icons/md";
import emptychatimg from "../../../../../assets/emptychat.png";
import videopart from "../../../../../assets/videopart.png";
import { IoMdTime } from "react-icons/io";
import { FaCheckCircle } from "react-icons/fa";
import { MdCancel } from "react-icons/md";
import nodoubt from "../../../../../assets/nodoubt.png";
import nopole from "../../../../../assets/nopole.png";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";


const ChatContainer = ({ doubtsEnabled, nameOfRoom, participantList, handleVideo, lectureId, socket, roomName, batch, name, userId, msgList, sendMessage, tabs, setTabs }) => {


    //msg
    const [msg, setMsg] = useState('')

    //handleChange
    const handleChange = (e) => {
        const { value } = e.target;
        setMsg(value);
    };

    //sending msg
    const handleSend = () => {

        if (msg?.toString()?.trim() !== '') {
            toast.success(msg)
            let info = { name: name, msg: msg, roomNameOfUser: roomName, batch: batch, to: roomName, imageUrl: '', id: socket.id, roomName: nameOfRoom }
            sendMessage(info)
            setMsg('')
        }
        else {
            toast.error('Pls Enter something')
        }
    }

    //getting Doubts

    const getDoubts = () => {
        socket.emit('getDoubts', {
            lectureId: lectureId,
            token: localStorage.getItem('token')
        }, (data) => {
            setDoubts(data)
            console.log(data)
        })
    }

    const [doubts, setDoubts] = useState([])
    useEffect(() => {
        if (doubtsEnabled) {
            getDoubts()
            socket.on('response-admin-to-user', (data) => {
                console.log('data', data)
                if (data?.status) {
                    handleVideo()
                }
                else { toast.error('Request Declined') }
            })
        }
    }, [doubtsEnabled])


    console.log('doubts', doubts)

    const handleVideoDoubt = () => {

        socket.emit('permission-user-to-admin', {
            userId: socket.id,
            name: name,
            for: 'video',
            status: true
        })
    }
    const handleTextDoubt = () => {
        if (doubtText !== '') {
            socket.emit('postDoubt', {
                title: doubtText,
                lectureId: lectureId,
                time: 10,
                token: localStorage.getItem('token')
            }, (data) => {
                console.log('doubt data', data)
                getDoubts()
                setDoubtText('')
            })
        }
        else {
            toast.error('Enter Something...')
        }
    }
    const [pollId, setPollId] = useState('')
    const [leaderBoard, setLeaderBoard] = useState([])
    console.log('Is Lecture Id', lectureId)
    const handlePollResponse = () => {

        socket.emit('postResponse', {

            lectureId: lectureId,
            options: pollOptions,
            token: localStorage.getItem('token'),
            duration: 10,
            pollId: pollId
        }, (data) => {
            console.log('doubt data', data)
            socket.emit('getPollLeaderBoardForUser', {
                lectureId: lectureId,
                pollId: pollId,
                token: localStorage.getItem('token'),

            }, (Leaderboard) => {
                console.log('LeaderBoard=>', Leaderboard)
                setLeaderBoard(Leaderboard)
            }
            )
        })
    }


    const [pollData, setPollData] = useState([])
    useEffect(() => {
        socket.on("doubt-added", () => {
            toast.success("Added");
        });
        socket.on("doubt-solved", (data) => {
            toast.success("solved");
            console.log("solved Doubt", data);
            getDoubts()
        });
        socket.on("student-submission-started", () => {
            toast.success("poll Started");
            socket.emit(
                "getPoll",
                {
                    lectureId: "65face7272faec4d0365f078",
                    token: localStorage.getItem("token"),
                },
                (data) => {
                    console.log("Data of poll", data);
                    setPollId(data?.data?.pollId);
                    setPollData(data?.data)
                }
            );
        });
    }, []);
    // console.log('MSG LIST', msgList)
    console.log("Tabs", pollData);

    //doubt text
    const [doubtText, setDoubtText] = useState('')
    const handleDoubtText = (e) => {

        setDoubtText(e.target.value)

    }




    //pollOptions
    const [pollOptions, setPollOptions] = useState([])
    return (
        <>
            <Toaster />

            <div className="chat-container">
                <div className="chat-container-box">
                    <div className="chat-top">
                        <span
                            onClick={() => {
                                setTabs({
                                    chat: true,
                                    doubt: {
                                        text: false,
                                        video: false,
                                    },
                                    poll: false,
                                });
                            }}
                        >
                            <MdChatBubbleOutline />
                            Chat
                        </span>
                        <span
                            onClick={() => {
                                setTabs({
                                    chat: false,
                                    doubt: {
                                        text: true,
                                        video: false,
                                    },
                                    poll: false,
                                });
                            }}
                        >
                            <MdOutlineLiveHelp />
                            Doubt
                        </span>
                        <span
                            onClick={() => {
                                setTabs({
                                    chat: false,
                                    doubt: {
                                        text: false,
                                        video: false,
                                    },
                                    poll: true,
                                });
                            }}
                        >
                            <MdOutlineAlignVerticalBottom />
                            Poll
                        </span>
                    </div>
                    <div className="chat-mid">
                        {tabs?.chat &&
                            (msgList?.length > 0 ? (
                                msgList?.map((item, index) => {

                                    return (
                                        <div
                                            className="msg-reply-container"
                                            style={{ display: "flex" }}
                                        >
                                            <Typography
                                                onMouseEnter={() => {
                                                    // setReply(true)
                                                }}
                                                onMouseLeave={() => {
                                                    // setReply(false)
                                                }}
                                                className="usermessage"
                                            >
                                                {/* <span className="from-to-box" style={{}} > {
                                    `${item?.name?.slice(0, 10)}...`} 
                                    from <span style={{ color: '#b042f5' }}>{item?.batchName ? item?.batchName : 'All'}</span> to <span style={{ color: '#b042f5' }}>{item?.to !== '' ? item?.to : 'hi'}</span></span> */}
                                                <span className="from-to-box" style={{}} >{item?.name}</span>
                                                <span className='msg-box' style={{}}>{item?.msg}</span>
                                            </Typography>


                                        </div>)
                                })) : (
                                <div className="empty-chat">
                                    <img src={emptychatimg} alt="emptychat" />
                                    <div className="empty-chat-descrip">
                                        <h3>Start a conversation</h3>
                                        <p>
                                            There are no messages here yet. Start a conversation by
                                            sending a message.
                                        </p>
                                    </div>
                                </div>
                            ))}
                        {(tabs?.doubt?.text || tabs?.doubt?.video) && <div className="ask-doubt-container">
                            <div className="doubt-btn-container">
                                <button
                                    onClick={() => {
                                        setTabs({
                                            chat: false,
                                            doubt: {
                                                text: false,
                                                video: true,
                                            },
                                            poll: false,
                                        });
                                    }}
                                    className="video-btn"
                                >
                                    Video
                                </button>
                                <button
                                    onClick={() => {
                                        setTabs({
                                            chat: false,
                                            doubt: {
                                                text: true,
                                                video: false,
                                            },
                                            poll: false,
                                        });
                                    }}
                                    className="text-btn"
                                >
                                    Text
                                </button>
                            </div>

                            {tabs?.doubt?.text && <>
                                <div>

                                    {doubts?.data?.length > 0 ? doubts?.data?.map((item, index) => {
                                        return (<>
                                            <div className="ask-doubt-textpart">
                                                <div className="textpart-box">
                                                    <div className="textpart-upper">
                                                        <p>
                                                            {item?.title}{" "}
                                                        </p>
                                                    </div>
                                                    <p style={{ border: "1px solid #dfdfdf" }}></p>
                                                    <div className="textpart-mid">
                                                        <p>
                                                            {item?.isResolved ? item?.answer : 'Yet to be resolved'}{" "}
                                                        </p>
                                                    </div>
                                                    <p style={{ border: "1px solid #dfdfdf" }}></p>
                                                    <div className="textpart-lower">
                                                        {item?.isResolved && < div >
                                                            <IoMdTime />
                                                            {item?.resolveTime}sec
                                                        </div>}
                                                        <div>
                                                            {item?.isResolved && <FaCheckCircle className="resolve-icon" />}
                                                            {item?.isResolved ? '  Resolved' : 'Not Resolved'}
                                                        </div>
                                                    </div>
                                                </div>

                                            </div ></>)
                                    }) : 'NO Doubts yet'}
                                    <input type='text' value={doubtText} onChange={handleDoubtText} />
                                    <button onClick={() => handleTextDoubt()}>
                                        Ask Text Doubt
                                    </button>
                                </div>
                                {/* <button onClick={() => handleTextDoubt()}>Ask Text Doubt</button> */}
                            </>}
                            {tabs?.doubt?.video && <div>
                                <div className="ask-doubt-videopart">
                                    <img src={videopart} alt="videopart" />
                                    <p>
                                        Please few minutes wait host to provide access to
                                        real-time Communication.
                                    </p>
                                </div>
                                <button onClick={() => handleVideoDoubt()}>
                                    Ask Video Doubt
                                </button>
                            </div>}
                        </div>}
                        {/* {tabs?.poll && 'Poll'} */}
                        {tabs?.poll && (
                            <div className="pole-container">
                                <div style={{ width: 150, height: 150 }}>
                                    <CircularProgressbar value={10} maxValue={pollData?.duration} text="10 sec" />
                                </div>

                                <div className="poll-options">
                                    {pollData?.options?.map((item, index) => {
                                        return (<>
                                            <div className="poll-opt-box" key={index}>
                                                <input type="radio" onChange={() => setPollOptions([item])} />
                                                <p>{item}</p>
                                            </div>
                                        </>)
                                    })}
                                    <button onClick={() => {
                                        handlePollResponse()
                                    }}>Submit Poll</button>


                                </div>
                            </div>
                        )}
                    </div>

                    {/* {tabs?.doubt?.text && (
                        <div>
                            <div className="ask-doubt-textpart">
                                <div className="textpart-box">
                                    <div className="textpart-upper">
                                        <p>
                                            Lorem Ipsum is simply dummy text of the printing
                                            andtypesetting industry?{" "}
                                        </p>
                                    </div>
                                    <p style={{ border: "1px solid #dfdfdf" }}></p>
                                    <div className="textpart-mid">
                                        <p>
                                            Lorem Ipsum is simply dummy text of the printing and
                                            typesetting industry?{" "}
                                        </p>
                                    </div>
                                    <p style={{ border: "1px solid #dfdfdf" }}></p>
                                    <div className="textpart-lower">
                                        <div>
                                            <IoMdTime />
                                            05:09
                                        </div>
                                        <div>
                                            <FaCheckCircle className="resolve-icon" />
                                            Resolved
                                        </div>
                                    </div>
                                </div>
                                <div className="textpart-box">
                                    <div className="textpart-upper">
                                        <p>
                                            Lorem Ipsum is simply dummy text of the printing
                                            andtypesetting industry?{" "}
                                        </p>
                                    </div>
                                    <p style={{ border: "1px solid #dfdfdf" }}></p>
                                    <div className="textpart-mid"></div>
                                    <p style={{ border: "1px solid #dfdfdf" }}></p>
                                    <div className="textpart-lower">
                                        <div>
                                            <IoMdTime />
                                            05:09
                                        </div>
                                        <div>
                                            <FaCheckCircle className="cancel-icon" />
                                            Not Resolved
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => handleTextDoubt()}>
                                Ask Text Doubt
                            </button>
                        </div>
                    )}
                    {tabs?.doubt?.video && (
                        <div>
                            <div className="ask-doubt-videopart">
                                <img src={videopart} alt="videopart" />
                                <p>
                                    Please few minutes wait host to provide access to
                                    real-time Communication.
                                </p>
                            </div>
                            <button onClick={() => handleVideoDoubt()}>
                                Ask Video Doubt
                            </button>
                        </div>
                    )} */}
                </div>


            </div >
            {tabs?.chat && <div className="chat-end">
                <div className="input-box">
                    <input
                        type="text"
                        placeholder="Enter Something..."
                        value={msg}
                        onChange={handleChange}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") handleSend();
                        }}
                    />
                    <MdOutlineEmojiEmotions className="emoji-icon" />
                    <SendIcon onClick={handleSend} className="chat-end-icon" />
                </div>
            </div>
            }

        </>
    );
};
export default ChatContainer;

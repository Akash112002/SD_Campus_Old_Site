//imports
import { useEffect, useState } from 'react'
import './ChatContainer.css'
import SendIcon from '@mui/icons-material/Send';
import toast, { Toaster } from 'react-hot-toast';
import { Typography } from '@mui/material';

const ChatContainer = ({ handleVideo, lectureId, socket, roomName, batch, name, userId, msgList, sendMessage, tabs, setTabs }) => {


    //msg
    const [msg, setMsg] = useState('')

    //handleChange
    const handleChange = (e) => {
        const { value } = e.target
        setMsg(value)
    }


    //sending msg
    const handleSend = () => {

        if (msg?.toString()?.trim() !== '') {
            toast.success(msg)
            let info = { name: name, msg: msg, roomNameOfUser: roomName, batch: batch, userId: userId, to: '', imageUrl: '', id: socket.id, roomName }
            sendMessage(info)
            setMsg('')
        }
        else {
            toast.error('Pls Enter something')
        }
    }

    //getting Doubts
    useEffect(() => {
        socket.emit('getDoubts', {
            lectureId: lectureId,
            token: localStorage.getItem('token')
        }, (data) => {
            console.log(data)
        })
        socket.on('response-admin-to-user', (data) => {
            console.log('data', data)
            if (data?.status) {
                handleVideo()
            }
            else { toast.error('Request Declined') }
        })
    }, [])



    const handleVideoDoubt = () => {

        socket.emit('permission-user-to-admin', {
            userId: socket.id,
            name: name,
            for: 'video',
            status: true
        })
    }
    const handleTextDoubt = () => {

        socket.emit('postDoubt', {
            title: "DOUBT",
            lectureId: lectureId,
            time: 10,
            token: localStorage.getItem('token')
        }, (data) => {
            console.log('doubt data', data)
        })
    }
    const [pollId, setPollId] = useState('')
    const handlePollResponse = () => {

        socket.emit('postResponse', {

            lectureId: "65face7272faec4d0365f078",
            options: 'a',
            token: localStorage.getItem('token'),
            duration: 10,
            pollId: pollId
        }, (data) => {
            console.log('doubt data', data)
        })
    }


    useEffect(() => {
        socket.on('doubt-added', () => {
            toast.success('Added')
        })
        socket.on('doubt-solved', (data) => {
            toast.success('solved')
            console.log('solved Doubt')
        })
        socket.on('student-submission-started', () => {
            toast.success('poll Started');
            socket.emit('getPoll', { lectureId: '65face7272faec4d0365f078', token: localStorage.getItem('token') }, (data) => {
                console.log('Data of poll', data)
                setPollId(data?.data?.pollId)
            })
        })
    }, [])
    // console.log('MSG LIST', msgList)
    console.log('Tabs', tabs)


    return (<>
        <Toaster />
        <div className="chat-container">
            <div className="chat-container-box">
                <div className='chat-top'>
                    <span onClick={() => {
                        setTabs({
                            chat: true, doubt: {
                                text: false,
                                video: false
                            },
                            poll: false
                        })
                    }}>Chat</span>
                    <span onClick={() => {
                        setTabs({
                            chat: false, doubt: {
                                text: true,
                                video: false
                            },
                            poll: false
                        })
                    }}>
                        Doubt




                    </span>
                    <span onClick={() => {
                        setTabs({
                            chat: false, doubt: {
                                text: false,
                                video: false
                            },
                            poll: true
                        })
                    }}>Poll</span>
                </div>
                <div className='chat-mid'>
                    {tabs?.chat && (msgList?.length > 0 ? msgList?.map((item, index) => {
                        // console.log('msglist', msgList)

                        // console.log('came here')
                        return <div className="msg-reply-container" style={{ display: 'flex' }}>
                            <Typography onMouseEnter={() => {
                                // setReply(true)
                            }}
                                onMouseLeave={() => {
                                    // setReply(false)
                                }}
                                className="usermessage">
                                {/* <span className="from-to-box" style={{}} > {
                                    `${item?.name?.slice(0, 10)}...`} 
                                    from <span style={{ color: '#b042f5' }}>{item?.batchName ? item?.batchName : 'All'}</span> to <span style={{ color: '#b042f5' }}>{item?.to !== '' ? item?.to : 'hi'}</span></span> */}
                                <span className="from-to-box" style={{}} >{item?.name}</span>
                                <span className='msg-box' style={{}}>{item?.msg}</span>
                            </Typography>


                        </div>
                    }) : 'Enter Something')}
                    {(tabs?.doubt?.text || tabs?.doubt?.video) && <div>
                        <button onClick={() => {
                            setTabs({
                                chat: false, doubt: {
                                    text: true,
                                    video: false
                                },
                                poll: false
                            })
                        }}>Text</button>
                        <button onClick={() => {
                            setTabs({
                                chat: false, doubt: {
                                    text: false,
                                    video: true
                                },
                                poll: false
                            })
                        }}>Video</button>

                        {tabs?.doubt?.text && <div>
                            <button onClick={() => handleTextDoubt()}>Ask Text Doubt</button>
                        </div>}
                        {tabs?.doubt?.video && <div>

                            <button onClick={() => handleVideoDoubt()}>Ask Video Doubt</button>
                        </div>}
                    </div>}
                    {tabs?.poll && 'Poll'}
                </div>
                <div className='chat-end'>
                    <div className="input-box">
                        <input type='text' placeholder='Enter Something...' value={msg} onChange={handleChange} onKeyDown={(e) => {
                            if (e.key === "Enter")
                                handleSend();
                        }} />
                        <SendIcon onClick={handleSend} className='chat-end-icon' />
                    </div>
                </div>

            </div>
        </div>
    </>)
}
export default ChatContainer
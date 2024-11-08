import "./DoubtDetails.css";
import sample from "../../../../assets/after-login-banner.png";
import Modal from "@mui/material/Modal";
import { Avatar, Divider } from "@mui/material";
import { BsThreeDotsVertical } from "react-icons/bs";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { BiCommentDetail } from "react-icons/bi";
import { IoIosHeart } from "react-icons/io";
import { IoAlertCircleOutline } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
import { IoMdSend } from "react-icons/io";
import { useContext, useEffect, useState } from "react";
import { CoursesData } from "../../../../context/courses/Courses";

export default function DoubtDetail({ doubtOpen, setDoubtOpen, batchId, selectedCommunity }) {
  const handleOpen = () => setDoubtOpen(true);
  const handleClose = () => setDoubtOpen(false);


  const { createBatchCommunityComments, getBatchCommunity, batchCommunityData } = useContext(CoursesData)

  const [msg, setMsg] = useState()
  const handleChange = (e) => {
    setMsg(e.target.value)
  }

  const onsubmit = () => {
    if (msg !== "") {
      createBatchCommunityComments({ msg: msg, batchCommunityId: selectedCommunity })
    }
  }

  useEffect(() => {
    if (selectedCommunity) {
      getBatchCommunity(selectedCommunity)
    }
  }, [selectedCommunity])
  return (
    <div>
      <Modal
        open={doubtOpen}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div className="doubt-detail-wrapper">
          <div className="doubt-detail-title">
            <h2>Post Detail</h2>
            <IoClose className="doubt-detail-icon" onClick={handleClose} />
          </div>{" "}
          <Divider />
          <div className="doubt-detail-parent">
            <div className="post-details">
              <div className="post-details-left">
                <div className="post-details-left-user-profile">
                  <Avatar />
                </div>
                <div className="post-details-left-batch-detail">
                  <div className="post-details-left-batch-name">
                    {batchCommunityData?.data?.user?.name}
                  </div>
                  <div className="post-details-left-user-name">{batchCommunityData?.data?.createdAt}</div>
                </div>
              </div>

              <div className="post-details-right">
                <IoAlertCircleOutline className="feed_icon" />
              </div>
            </div>
            <Divider />
            <div className="post-title">
              {batchCommunityData?.data?.desc}
            </div>
            {batchCommunityData?.data?.problemImage !== '' && <div className="post-content" onClick={() => setDoubtOpen(true)}>
              <img src={batchCommunityData?.data?.problemImage} />
            </div>
            }
            <div className="post-comments">
              <div className="doubt-like">
                <IoIosHeart className="doubt_icon" />{batchCommunityData?.data?.likes}
              </div>
              <div className="doubt-view">
                {" "}
                <MdOutlineRemoveRedEye className="doubt_icon" /> {batchCommunityData?.data?.views}
              </div>

              <div className="doubt-comment">
                <BiCommentDetail className="doubt_icon" />
                2
                {/* {batchCommunityData?.data?.} */}
              </div>
            </div>

            <Divider />
            <div className="doubt-detail-lower">
              <div className="doubt-detail-cmnts">
                <h2>Comments(50)</h2>
                <div>
                  {" "}
                  <div className="post-comments-user-profile">
                    <Avatar />
                  </div>
                  <div className="post-comments-user-comment-box detail-cmnt-box">
                    <div>
                      <div className="post-comments-user-name">
                        Ajay Singh . 5 minutes ago
                      </div>
                      <div className="post-comments-user-comment">
                        Hi, Kindly call at 080-49232873 for purchase related
                        information so that team can help you.
                      </div>
                    </div>

                    <BsThreeDotsVertical />
                  </div>
                </div>
              </div>{" "}
              <div className="doubt-detail-cmnt-section">
                {" "}
                <div className="post-comments-user-profile">
                  <Avatar />
                </div>
                <div className="doubt-detail-input-container">
                  {" "}
                  <div
                    className="post-comments-user-comment-box"
                    style={{ background: "#fff" }}
                  >
                    <input onChange={handleChange} placeholder="Add Comment Here..." />
                  </div>
                  <div className="doubt-detail-btn-container" onClick={onsubmit}>
                    <IoMdSend />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}

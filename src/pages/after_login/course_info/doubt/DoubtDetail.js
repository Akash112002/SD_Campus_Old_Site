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

export default function DoubtDetail({ doubtOpen, setDoubtOpen }) {
  const handleOpen = () => setDoubtOpen(true);
  const handleClose = () => setDoubtOpen(false);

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
                    Anmol Singh
                  </div>
                  <div className="post-details-left-user-name">56 min ago</div>
                </div>
              </div>

              <div className="post-details-right">
                <IoAlertCircleOutline className="feed_icon" />
              </div>
            </div>
            <Divider />
            <div className="post-title">
              24 Questions or 7 Question ke answer kay hai?
            </div>
            <div className="post-content" onClick={() => setDoubtOpen(true)}>
              <img src={sample} />
            </div>

            <div className="post-comments">
              <div className="doubt-like">
                <IoIosHeart className="doubt_icon" /> 10
              </div>
              <div className="doubt-view">
                {" "}
                <MdOutlineRemoveRedEye className="doubt_icon" /> 50
              </div>

              <div className="doubt-comment">
                <BiCommentDetail className="doubt_icon" />
                60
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
                    <input placeholder="Add Comment Here..." />
                  </div>
                  <div className="doubt-detail-btn-container">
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

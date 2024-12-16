import * as React from "react";
import Modal from "@mui/material/Modal";
import { FaRegComment } from "react-icons/fa";
import "./CommentModal.css";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import { Avatar, Button, Popover, Typography } from "@mui/material";
import {
  MdOutlineCancel,
  MdOutlineDeleteForever,
  MdOutlineEdit,
  MdOutlineReportProblem,
} from "react-icons/md";
import { BsThreeDotsVertical } from "react-icons/bs";
import logo from "../../../assets/avatar.jpg";
import { IoMdSend } from "react-icons/io";

export default function CommentModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <div>
      <div onClick={handleOpen}>
        <FaRegComment className="micro-learning-icon" />
      </div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div className="comment-modal-wrapper">
          <div className="comment-modal-upper">All Comments (50)</div>
          <p style={{ border: "1px solid #efefef" }}></p>
          <div className="comment-modal-lower">
            {" "}
            <div className="doubt-detail-lower">
              {/* {true && particularBatchDoubtData?.data && ( */}
              <div className="doubt-detail-cmnts main-comments2">
                <div
                  //   key={index}
                  //   onClick={(e) => {
                  //     e.stopPropagation();
                  //     setPopoverHelper(item?.commentId);
                  //   }}
                  className="doubt-detail-cmnt-inner"
                >
                  {" "}
                  <div style={{ display: "flex", gap: "8px" }}>
                    {" "}
                    <div className="post-comments-user-profile">
                      <Avatar src={logo} />
                    </div>
                    <div className="post-comments-user-comment-box detail-cmnt-box">
                      <div>
                        <div className="post-comments-user-name">
                          Akash
                          <RiVerifiedBadgeFill
                            style={{ color: "var(--primaryColor)" }}
                          />
                          <span
                            style={{
                              fontWeight: "500",
                              color: "var(--textGray)",
                            }}
                          >
                            23/12/1024
                          </span>
                        </div>
                        <div className="post-comments-user-comment">
                          hehehehehheheheheheh
                        </div>
                        {/* <div className="reply-action-container">
                                    <div
                                      onClick={() =>
                                        handleReplyToComments(item)
                                      }
                                    >
                                      <CgMailReply /> Reply |
                                    </div>{" "}
                                    <div
                                      className="post-comments-user-replies"
                                      onClick={() => {
                                        // setReplyComment(item)
                                        if (replies?.show) {
                                          setReplies({
                                            show: false,
                                            replies: [],
                                            id: "",
                                          });
                                        } else {
                                          setReplies({
                                            show: true,
                                            replies: item?.replies,
                                            id: item?.commentId,
                                          });
                                        }
                                      }}
                                    >
                                      {item?.replies?.length} Replies
                                    </div>
                                  </div> */}
                      </div>

                      <Button
                        //  aria-describedby={`comment-${index}`}
                        sx={{ background: "transparent" }}
                        // onClick={handleClick}
                      >
                        <BsThreeDotsVertical />
                      </Button>
                      {/* {item?.commentId == popoverHelper && (
                        <Popover
                          // id={`comment-${index}`}
                          open={open}
                          anchorEl={anchorEl}
                          onClose={handleClosePopover}
                          anchorOrigin={{
                            vertical: "bottom",
                            horizontal: "left",
                          }}
                        >
                          {item?.isMyComment && (
                            <Typography
                              className="post-edit"
                              onClick={() => {
                                setAnchorEl(null);
                                setIsEditComment({
                                  show: true,
                                  data: item,
                                  replyComment: false,
                                });
                              }}
                              sx={{
                                ...popOverItemStyle,
                                fontSize: "1rem",
                              }}
                            >
                              <MdOutlineEdit />
                              Edit{" "}
                            </Typography>
                          )}
                          {item?.isMyComment && (
                            <Typography
                              className="post-delete"
                              onClick={() => {
                                setAnchorEl(null);
                                setDeleteHelperState({
                                  type: "comment",
                                  data: item,
                                  selectedCommunity: selectedCommunity,
                                  show: true,
                                });
                                // handleCommentdelete(item);
                              }}
                              sx={{
                                ...popOverItemStyle,
                                fontSize: "1rem",
                              }}
                            >
                              <MdOutlineDeleteForever />
                              Delete
                            </Typography>
                          )}
                          {!item?.isMyComment && (
                            <Typography
                              onClick={(e) => {
                                e.stopPropagation();
                                setAnchorEl(null);

                                setShowReport({
                                  show: true,
                                  type: "comment",
                                  data: item,
                                });
                              }}
                              sx={{
                                ...popOverItemStyle,
                              }}
                            >
                              <MdOutlineReportProblem />
                              Report
                            </Typography>
                          )}
                        </Popover>
                      )} */}
                    </div>
                  </div>
                  {/* {replies?.show && item?.commentId == replies?.id && ( */}
                  <div className="doubt-detail-cmnts">
                    {/* <h2> <IoIosArrowRoundBack style={{ cursor: 'pointer' }} onClick={() => {
                          setReplyComment(-1)
                          setReplies({ show: false, replies: [] })
                        }} />Replies</h2> */}
                    {/* {particularBatchDoubtData?.data?.comments?.length > 0 ? */}
                    {/* {replies?.replies?.length > 0 ? (
                        replies?.replies?.map((i, index) => {
                          return ( */}
                    <div
                      //   key={index}
                      //   onClick={(e) => {
                      //     e.stopPropagation();
                      //     setPopoverHelper(i?.replyId);
                      //   }}
                      style={{
                        display: "flex",
                        gap: "8px",
                        marginLeft: "10px",
                      }}
                    >
                      {" "}
                      <div className="post-comments-user-profile">
                        <Avatar src={logo} />
                        {/* <Avatar src={item?.user?.profileIcon} /> */}
                      </div>
                      <div className="post-comments-user-comment-box detail-cmnt-box">
                        <div>
                          <div className="post-comments-user-name">
                            Akash
                            <RiVerifiedBadgeFill
                              style={{
                                color: "var(--primaryColor)",
                              }}
                            />
                            <span
                              style={{
                                fontWeight: "500",
                                color: "var(--textGray)",
                              }}
                            >
                              23/12/2024
                            </span>
                            {/* Rahul . 23 min ago */}
                          </div>
                          <div className="post-comments-user-comment">
                            heheheheh
                          </div>
                        </div>

                        <Button
                          //   aria-describedby={index}
                          sx={{
                            background: "transparent",
                          }}
                          //   onClick={handleClickReply}
                        >
                          <BsThreeDotsVertical />
                        </Button>
                        {/* {i?.replyId == popoverHelper && (
                          <Popover
                            id={index}
                            open={openReply}
                            anchorEl={anchorElReply}
                            onClose={handleClosePopoverReply}
                            anchorOrigin={{
                              vertical: "bottom",
                              horizontal: "left",
                            }}
                          >
                            {i?.isMyReplyComment && (
                              <Typography
                                onClick={() => {
                                  setIsEditComment({
                                    show: true,
                                    data: i,
                                    replyComment: true,
                                  });
                                }}
                                sx={{
                                  ...popOverItemStyle,
                                }}
                              >
                                <MdOutlineEdit />
                                Edit{" "}
                              </Typography>
                            )}
                            {i?.isMyReplyComment && (
                              <Typography
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setDeleteHelperState({
                                    type: "replyComment",
                                    data: i,
                                    selectedCommunity: selectedCommunity,
                                    show: true,
                                  });
                                  // handleReplyCommentDelete(
                                  //   i
                                  // );
                                }}
                                sx={{
                                  ...popOverItemStyle,
                                }}
                              >
                                <MdOutlineDeleteForever />
                                Delete
                              </Typography>
                            )}
                            {!i?.isMyReplyComment && (
                              <Typography
                                onClick={() => {
                                  setShowReport({
                                    show: true,
                                    type: "replyComment",
                                    data: i,
                                  });
                                }}
                                sx={{
                                  ...popOverItemStyle,
                                }}
                              >
                                <MdOutlineReportProblem />
                                Report
                              </Typography>
                            )}
                          </Popover>
                        )} */}
                      </div>
                    </div>
                    {/* );
                        })
                      ) : (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            width: "100%",
                          }}
                        >
                          "No Comments, be the first one to comment..."
                        </div>
                      )} */}
                  </div>
                  {/* //   )} */}
                </div>
              </div>
              {/* )}{" "} */}
              {/* {replyComment !== -1 && ( */}
              <div className="reply-to rep-cmnt-to">
                <p>
                  <span> Reply To : Ekansh </span>

                  <MdOutlineCancel
                    style={{ cursor: "pointer" }}
                    // onClick={() => setReplyComment(-1)}
                    className="reply-close-icon"
                  />
                </p>{" "}
              </div>
              {/* //   )} */}
              {/* {((isEditComment?.show && !isEditComment?.replyComment && isEditComment?.data?.image)) && <div className="cmnt-img-container">
                {" "}
                <div className="image-preview-container">
                  <img
                    src={isEditComment?.data?.image}
                    alt="uploadpic"
                    className="upload-pic-icon"
                  />
                  <button className="remove-btn" onClick={() => setImage('')}>
                    &times;
                  </button>
                </div>
              </div>} */}
              <div className="doubt-detail-cmnt-section">
                {" "}
                <div className="post-comments-user-profile">
                  <Avatar src={logo} />
                </div>
                <div className="doubt-detail-input-container">
                  {" "}
                  <div
                    className="post-comments-user-comment-box"
                    style={{ background: "#fff" }}
                  >
                    <input
                      id="input_box"
                      //   onChange={handleChange}
                      //   onKeyDown={(e) => {
                      //     if (e.key == "Enter") {
                      //       onsubmit();
                      //     }
                      //   }}
                      //   value={msg}
                      placeholder="Add Comment Here..."
                    />
                  </div>
                  <div
                    className="doubt-detail-btn-container"
                    // onClick={onsubmit}
                  >
                    <IoMdSend />
                  </div>
                </div>
              </div>
            </div>{" "}
          </div>
        </div>
      </Modal>
    </div>
  );
}

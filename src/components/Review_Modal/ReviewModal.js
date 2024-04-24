import React, { useContext, useEffect, useState } from "react";
import "./ReviewModal.css";
import Modal from "@mui/material/Modal";
import Stars from "../Stars/Stars";
import { IoClose } from "react-icons/io5";
import Textarea from "@mui/joy/Textarea";

const ReviewModal = ({ modalOpen, setModalOpen }) => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setModalOpen(true);
  const handleClose = () => setModalOpen(false);

  return (
    <>
      <div className="modal_wrapper">
        <Modal
          open={modalOpen}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <div className="review_modal_box">
            <div className="modal_header">
              <h2 id="modal-modal-title">Write a Review</h2>
              <IoClose className="close_icon" onClick={handleClose} />
            </div>

            <p style={{ border: "1px solid #e2e2e2" }}></p>
            <div className="modal_down">
              <p>Your rating help us improve</p>
              <Stars />

              <p id="modal-modal-description" sx={{ mt: 2 }}>
                Add detailed Review
              </p>
              <Textarea
                minRows={4}
                maxRows={4}
                placeholder="Write your review here"
              />

              <button className="submit_review_btn">Submit</button>
            </div>
          </div>
        </Modal>
      </div>
    </>
  );
};

export default ReviewModal;

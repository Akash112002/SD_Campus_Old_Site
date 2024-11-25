import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import lockPopup from "../../../../assets/lockpopup.png";
import "./LockPopup.css";

export default function LockPopupModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <div>
      <Button onClick={handleOpen}>Open modal</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div className="lock-popup-container">
          <div className="lock-popup-upper">
            <img src={lockPopup} alt="lock" />
            <h1>Locked!</h1>
            <p>Purchase this batch to unlock all Quizes.</p>
          </div>
          <p style={{ border: "1px solid #dfdfdf", width: "100%" }}></p>
          <div className="lock-popup-lower">
            <button className="popup-cancel" onClick={handleClose}>
              Cancel
            </button>
            <button className="popup-buynow">Buy now</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

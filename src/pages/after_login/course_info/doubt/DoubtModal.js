import * as React from "react";
import Modal from "@mui/material/Modal";
import { RiQuestionnaireFill } from "react-icons/ri";
import "./Doubt.css";
import uploadPic from "../../../../assets/uploadpic.png";
import { IoClose } from "react-icons/io5";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 600,
  bgcolor: "background.paper",
  boxShadow: 12,
  borderRadius: 2,
};

export default function DoubtModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [image, setImage] = React.useState(null);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleRemoveImage = () => {
    setImage(null);
  };

  return (
    <div>
      <button onClick={handleOpen} className="ask-btn">
        Ask Your Doubt <RiQuestionnaireFill className="doubt-icon" />
      </button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div className="ask-doubt-wrapper">
          <div className="upload-wrapper">
            <div className="ask-modal-header">
              <h1>RaNise a Doubt</h1>
              <IoClose className="doubt-icon" onClick={handleClose} />
            </div>
            <p style={{ border: "1px solid #efefef" }}></p>
            <div className="upload-container">
              <select>
                <option>akash</option>
              </select>

              <input type="text" placeholder="Tell us more about the issue." />

              <div className="upload-container">
                <label className="upload-label">Attach Photos (Optional)</label>

                <div
                  className="upload-box"
                  onClick={() => document.getElementById("file-input").click()}
                >
                  {image ? (
                    <div className="image-preview-container">
                      <img
                        src={image}
                        alt="Uploaded"
                        className="uploaded-image"
                      />
                      <button
                        className="remove-btn"
                        onClick={handleRemoveImage}
                      >
                        &times;
                      </button>
                    </div>
                  ) : (
                    <img
                      src={uploadPic}
                      alt="uploadpic"
                      className="upload-pic-icon"
                    />
                  )}
                </div>
                <input
                  type="file"
                  id="file-input"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleImageUpload}
                />
              </div>

              <p className="upload-rule">You can upload up to 25MB</p>

              <p style={{ border: "1px solid #efefef" }}></p>

              <button className="doubt-submit">Submit</button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}

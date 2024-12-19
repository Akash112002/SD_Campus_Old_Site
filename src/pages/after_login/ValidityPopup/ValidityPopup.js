import Button from "@mui/material/Button";
import React from "react";
import Modal from "@mui/material/Modal";
import "./ValidityPopup.css";
import { IoClose } from "react-icons/io5";
import bulbIcon from "../../../assets/bulb.svg";
import available from "../../../assets/available.png";
import notAvailable from "../../../assets/notavailable.png";
import recomm from "../../../assets/recomm.svg";
import { MdOutlineSyncAlt } from "react-icons/md";

export default function ValidityModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const planNames = [
    "2-Way Live Classes",
    "Recorded Lectures",
    "DPPs and Notes",
    "Quiz and Tests",
    "Community",
    "Announcement",
    "Doubt Solve",
    "1:1 Mentorship",
    "Switch Batch anytime",
    "24*7 Help & Support",
  ];

  return (
    <div>
      <div
        onClick={handleOpen}
        style={{
          color: "var(--primaryColor)",
          display: "flex",
          alignItems: "center",
          gap: "5px",
          cursor: "pointer",
        }}
      >
        <MdOutlineSyncAlt />
        Change Validity{" "}
      </div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div className="validity-modal-container">
          <div className="validity-modal-upper">
            {" "}
            <h1>आरम्भ UP SAINIK CLASS 6 BATCH 2025 </h1>
            <IoClose className="validity-close-icon" onClick={handleClose} />
          </div>
          <p style={{ border: "1px solid #D9D9D9" }}></p>
          <div className="validity-modal-lower">
            <div className="plans-button">
              <button className="beginner">Beginner</button>
              <button className="achiever">Achiever</button>
              <button className="champion">
                Champion{" "}
                <img src={recomm} alt="recomm" className="recomm-img" />
              </button>
            </div>
            <div className="validity-modal-middle">
              <div className="validity-middle-left">
                <h2>Features</h2>
                <div>
                  {" "}
                  {planNames.map((item, index) => (
                    <p key={index}>{item}</p>
                  ))}
                </div>
              </div>
              <div className="validity-middle-right">
                <div className="sixmnths">
                  <h2>
                    {" "}
                    06 <br /> Months
                  </h2>
                  <span className="validity-img-container">
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />{" "}
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                    <img
                      className="notavailable"
                      src={notAvailable}
                      alt="notAvailable"
                    />
                    <img
                      className="notavailable"
                      src={notAvailable}
                      alt="notAvailable"
                    />
                  </span>
                </div>
                <div className="twemonts">
                  <h2>
                    12 <br /> Months
                  </h2>
                  <span className="validity-img-container">
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />{" "}
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                  </span>
                </div>
                <div className="eighteenmnths">
                  <h2 style={{ color: "#fecd3d " }}>
                    18 <br /> Months
                  </h2>
                  <span className="validity-img-container">
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />{" "}
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                    <img src={available} alt="available" />
                  </span>
                </div>
              </div>
            </div>
            <div style={{ padding: "0px 15px" }}>
              {" "}
              <div className="keypoint">
                <img src={bulbIcon} alt="bulbIcon" />
                <p>
                  Discover the benefits of Sainik 12 Months{" "}
                  <span
                    style={{
                      color: "#FECD3D",
                      cursor: "pointer",
                      borderBottom: "1px solid #efcd3d",
                      fontSize: "0.8rem",
                    }}
                  >
                    Know More
                  </span>{" "}
                </p>
              </div>
            </div>

            <p style={{ border: "1px solid #D9D9D9" }}></p>
            <div className="validity-modal-bottom">
              <div>
                <span>
                  <h2 className="validity-modal-price">₹10000</h2>
                  <p style={{ color: "var(--textGray)" }}>
                    <del>19999</del>
                  </p>
                </span>
                <p className="validity-off">83% OFF</p>
              </div>
              <button className="validity-modal-butNow">Buy Now</button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}

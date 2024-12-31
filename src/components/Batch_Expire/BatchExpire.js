import React from "react";
import "./BatchExpire.css";
import bellIcon from "../../assets/bell.svg";

const BatchExpire = () => {
  return (
    <>
      <div className="batch-expire-wrapper">
        <div className="batch-expire-container">
          <div className="batch-expire-uppper">
            {" "}
            <img src={bellIcon} alt="bellIcon" />
            <h1>Batch Expiring in 7 Days</h1>
            <p>Upgrade this batch to unlock all Classes.</p>
          </div>
          <p style={{ border: "1px solid #dfdfdf" }}></p>
          <div className="batch-expire-btns">
            <button className="batch-expire-cancel">cancel</button>
            <button className="batch-expire-continue">continue</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default BatchExpire;

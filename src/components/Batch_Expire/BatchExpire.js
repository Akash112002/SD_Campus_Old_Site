import React from "react";
import "./BatchExpire.css";
import bellIcon from "../../assets/bell.svg";
import { useNavigate, useParams } from "react-router-dom";

const BatchExpire = ({ setShowExpiry, data }) => {

  //navigation to extend validity page
  const navigate = useNavigate();

  //batch-slug
  const { slug } = useParams();


  return (
    <>
      <div className="batch-expire-wrapper">
        <div className="batch-expire-container">
          <div className="batch-expire-uppper">
            {" "}
            <img src={bellIcon} alt="bellIcon" />
            <h1>Batch Expiring in {data?.daysLeft} Days</h1>
            <p>Upgrade this batch to unlock all Classes.</p>
          </div>
          <p style={{ border: "1px solid #dfdfdf" }}></p>
          <div className="batch-expire-btns">
            <button className="batch-expire-cancel" onClick={() => { setShowExpiry(false) }}>cancel</button>
            <button className="batch-expire-continue" onClick={() => {
              // if (data?.daysLeft < 8) {
              navigate(`/learning/${slug}/add-validity`)
              // }
            }}>continue</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default BatchExpire;

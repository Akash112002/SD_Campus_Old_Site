import React from "react";
import "./Address.css";
import mapImg from "../../../../../assets/centers/location.png";

const Address = () => {
  return (
    <>
      <div className="address_wrapper">
        <div className="address_container">
          {" "}
          <h1>
            SD Center{" "}
            <span style={{ color: "var(--secondaryColor)" }}> Address</span>
          </h1>
          <p style={{ border: "1px solid #dfdfdf" }}></p>
          <div className="map_location">
            <img src={mapImg} alt="location" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Address;

import React from "react";
import "./Doubt.css";

import DoubtModal from "./DoubtModal";

const Doubt = () => {
  return (
    <>
      <div className="doubt-container">
        <h3>No Doubt Found</h3>

        <div>
          <DoubtModal />
        </div>
      </div>
    </>
  );
};

export default Doubt;

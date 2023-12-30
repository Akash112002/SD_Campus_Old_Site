import React, { useContext, useEffect, useState } from "react";
import "./TopEducators.css";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import Educators from "../../../components/Educators/Educators";
import Wrapper from "../../../components/Wrapper/Wrapper";

const TopEducators = ({ from, list }) => {
  return (
    <>
      <div className="top_educators_wrapper" data-aos="fade-right">
        {from == "Course Details" && (
          <h1>
            Learn with India’s Best{" "}
            <span className="primary_color">Educators</span>
          </h1>
        )}
        {from !== "Course Details" && (
          <>
            {" "}
            <h1>
              Learn with India’s Best{" "}
              <span className="primary_color">Educator</span>
            </h1>
            <div className="keys">
              <p>
                <TaskAltIcon style={{ color: "  #9603f2" }} />
                Result Driven Faculties
              </p>
              <p>
                <TaskAltIcon style={{ color: "  #9603f2" }} />
                Vast Experience of Teaching
              </p>
              <p>
                <TaskAltIcon style={{ color: "  #9603f2" }} />
                Magical Style of Teaching
              </p>
            </div>
          </>
        )}

        <div style={{ marginTop: "-2rem" }}>
          <Wrapper>
            <div style={{ width: "100%", overflow: "hidden" }}>
              <Educators />
            </div>
          </Wrapper>
        </div>

        {/* </div> */}
      </div>
    </>
  );
};

export default TopEducators;

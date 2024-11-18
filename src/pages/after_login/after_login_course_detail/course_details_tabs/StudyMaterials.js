import React from "react";
import { FaRegAddressCard } from "react-icons/fa";
import { FaRegNoteSticky } from "react-icons/fa6";
import { MdOutlineCampaign, MdOutlineNoteAlt, MdOutlineRule } from "react-icons/md";

const StudyMaterials = ({ setShow, show, course }) => {
  return (
    <>
      <div>
        {" "}
        <div className="course_details_study" id="study-course-details">
          <h2
            style={{
              borderBottom: "3px solid var(--primaryColor)",
              display: "table",
              textAlign: "center",
              margin: "0 auto",
            }}
          >
            Study Materials
          </h2>

          <div className="study_container">
            <div
              className="study_box"
              onClick={() =>
                setShow({ classes: true, home: false, lecture: false })
              }
            >
              <FaRegAddressCard className="study_box_icon" />
              <p>Classes</p>
            </div>
            <div className="study_box"
              onClick={() =>
                setShow({ classes: true, home: false, lecture: false })
              }>
              <MdOutlineRule className="study_box_icon" />
              <p>Tests</p>
            </div>
            <div className="study_box"
              onClick={() =>
                setShow({ classes: true, home: false, lecture: false })
              }>
              <MdOutlineNoteAlt className="study_box_icon" />
              <p>Notes</p>
            </div>
            <div className="study_box">
              <FaRegNoteSticky className="study_box_icon" />
              <p>DPP’s</p>
            </div>
            <div className="study_box" onClick={() =>
              setShow({ classes: true, home: false, lecture: false })
            }>
              <MdOutlineCampaign className="study_box_icon" />
              <p>Announcemnets</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default StudyMaterials;

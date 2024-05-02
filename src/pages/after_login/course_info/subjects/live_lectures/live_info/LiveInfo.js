import React from "react";
import "./LiveInfo.css"

const LiveInfo = ({ lectureDetails }) => {
  return (
    <>
      <div className="live_info_wrapper">
        <div className="live_info_upper">
          {" "}
          <h1>{lectureDetails?.lectureTitle}</h1>
          <p>
            <span>By :</span> {lectureDetails?.teacher?.name}
          </p>
        </div>

        <div className="live_info_lower">
          <p>Start Date : {lectureDetails?.starting_date}</p>
          <p>Duration : {lectureDetails?.duration} Months</p>
          <p>Batch Details:</p>

          <ol>
            <div
              dangerouslySetInnerHTML={{ __html: lectureDetails?.description }}
            />
            {/* <li>
              The Batch is Completely based on the syllabus of Chandigarh JBT
              PRT 2023.
            </li>
            <li>
              The best faculties in India will cover the full syllabus of each
              subject General Awareness Reasoning Ability{" "}
            </li>
            <li>
              Arithmetical and Numerical Ability Teaching Aptitude Information &
              Communication Technology (ICT) Test{" "}
            </li>
            <li>
              of Punjabi Language and Comprehension Test of Hindi Language and
              Comprehension Test of English{" "}
            </li>
            <li>
              Language and Comprehension Mathematics General Science Social
              Science.
            </li>
            <li>All the classes will be live only on our SD Campus App</li>
            <li>In-depth explanation of all the topics.</li>
            <li>
              Classes will be held 6 days a week, each class duration will be 1
              hour
            </li>
            <li>
              Class notes will be uploaded on the SD Campus App in the batch in
              PDF Format.
            </li>
            <li>
              Chapter Wise Practice Sheet Will be provided at the end of the
              chapter
            </li>
            <li>Classes will start from 28 Nov 2023</li>
            <li>The syllabus will be completed by 15 Feb 202$</li>
            <li>Weekly Doubt Session will be held on SD Campus Application</li>
            <li>Regular test will held in the SD Campus App</li>
            <li>Daily Practice Problem will be provided</li> */}
          </ol>
        </div>
      </div>
    </>
  );
};

export default LiveInfo;

import React, { useContext, useEffect } from "react";
import "./Doubt.css";

import DoubtModal from "./DoubtModal";
import DoubtPostModal from "./DoubtPostModal";
import { CoursesData } from "../../../../context/courses/Courses";
import { Toaster } from "react-hot-toast";

const Doubt = ({ batchId, batchSlug }) => {

  //context
  const { getBatchDoubts, batchDoubts } = useContext(CoursesData)

  //api call
  useEffect(() => {
    if (batchId) {
      getBatchDoubts(batchId, 1, 10)
    }
  }, [batchId])


  return (
    <>
      <Toaster />
      <div className="doubt-container">
        {/* {batchDoubts?.data?.doubts?.length > 0 ? batchDoubts?.data?.doubts?.map((item, index) => { return <><DoubtPostModal /></> }) : 'No Doubt'} */}
        <DoubtPostModal />
        {/* <h3>No Doubt Found</h3> */}

        <div>
          <DoubtModal batchSlug={batchSlug} batchId={batchId} />
        </div>
      </div>
    </>
  );
};

export default Doubt;

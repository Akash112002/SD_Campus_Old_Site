import React, { useContext, useEffect } from "react";
import "./Doubt.css";
import DoubtModal from "./DoubtModal";
import DoubtPostModal from "./DoubtPostModal";
import { CoursesData } from "../../../../context/courses/Courses";
import DoubtDetail from "./DoubtDetail";
import doubtImg from "../../../../assets/doubt.png";
import { Toaster } from "react-hot-toast";

const Doubt = ({ batchId, batchSlug }) => {
  //modal state
  const [open, setOpen] = React.useState(false);

  //doubt modal state

  const [doubtOpen, setDoubtOpen] = React.useState(false);

  //context
  const { getBatchDoubts, batchDoubts } = useContext(CoursesData);

  //api call
  useEffect(() => {
    console.log(batchId)
    if (batchId) {
      getBatchDoubts(batchId, 1, 10);
    }
  }, [batchId]);


  const [selectedCommunity, setSelectedCommunity] = React.useState(-1)
  return (
    <>
      <Toaster />
      <div className="doubt-container">
        {/* <div className="create-doubt-container">
          <div className="create-doubt">
            <img src={doubtImg} alt="doubt-img" />
            <p>No Posts Found!</p>
            <button onClick={() => setOpen(true)}>Create Post</button>
          </div>
        </div> */}

        <DoubtDetail doubtOpen={doubtOpen} setDoubtOpen={setDoubtOpen} batchId={batchId} selectedCommunity={selectedCommunity} />

        {batchDoubts?.data?.communities?.length > 0 ? batchDoubts?.data?.communities?.map((item, index) => { return <><DoubtPostModal batchId={batchId} data={item} setSelectedCommunity={setSelectedCommunity} setDoubtOpen={setDoubtOpen} /></> }) : <div className="create-doubt-container">
          <div className="create-doubt">
            <img src={doubtImg} alt="doubt-img" />
            <p>No Posts Found!</p>
            <button onClick={() => setOpen(true)}>Create Post</button>
          </div>
        </div>}

        {/* <DoubtPostModal doubtOpen={doubtOpen} setDoubtOpen={setDoubtOpen} batchId={batchId} /> */}

        {/* <h3>No Doubt Found</h3> */}

        <div>
          <DoubtModal
            batchSlug={batchSlug}
            batchId={batchId}
            open={open}
            setOpen={setOpen}
          />
        </div>
      </div>
    </>
  );
};

export default Doubt;

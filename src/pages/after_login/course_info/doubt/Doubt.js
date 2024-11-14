import React, { useContext, useEffect, useState } from "react";
import "./Doubt.css";
import DoubtModal from "./DoubtModal";
import DoubtPostModal from "./DoubtPostModal";
import { CoursesData } from "../../../../context/courses/Courses";
import DoubtDetail from "./DoubtDetail";
import doubtImg from "../../../../assets/doubt.png";
import { Toaster } from "react-hot-toast";
import DoubtPrivacyPolicy from "./DoubtPrivacyPolicy";
import Loader from "../../../../components/Loader/Loader";
import ReportBox from "./ReportBox";

const Doubt = ({ batchId, batchSlug }) => {
  //modal state
  const [open, setOpen] = React.useState(false);

  //Edit
  const [isEdit, setIsEdit] = useState({ show: false, data: {} });

  //call state
  const [helperState, setHelperState] = React.useState(false);

  //doubt modal state

  const [doubtOpen, setDoubtOpen] = React.useState(false);

  //privacyPolicy
  const [doubtPrivacyPolicy, setDoubtPrivacyPolicy] = useState(false);

  //context
  const { getBatchDoubts, batchDoubts } = useContext(CoursesData);

  //loading
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (batchDoubts) {
      setLoading(false);
    }
  }, [batchDoubts]);

  //api call
  useEffect(() => {
    console.log(batchId);
    if (batchId) {
      getBatchDoubts(batchId, 1, 10);
    }
  }, [batchId, helperState]);

  const [selectedCommunity, setSelectedCommunity] = React.useState(-1);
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

        <DoubtDetail
          setDoubtPrivacyPolicy={setDoubtPrivacyPolicy}
          doubtPrivacyPolicy={doubtPrivacyPolicy}
          doubtOpen={doubtOpen}
          setDoubtOpen={setDoubtOpen}
          batchId={batchId}
          selectedCommunity={selectedCommunity}
          helperState={helperState}
          setHelperState={setHelperState}
        />

        {loading ? (
          <Loader />
        ) : batchDoubts?.data?.communities?.length > 0 ? (
          batchDoubts?.data?.communities?.map((item, index) => {
            return (
              <>
                <DoubtPostModal
                  setIsEdit={setIsEdit}
                  setOpen={setOpen}
                  isEdit={isEdit}
                  helperState={helperState}
                  setHelperState={setHelperState}
                  batchId={batchId}
                  data={item}
                  setSelectedCommunity={setSelectedCommunity}
                  setDoubtOpen={setDoubtOpen}
                />
              </>
            );
          })
        ) : (
          <div className="create-doubt-container">
            <div className="create-doubt">
              <img src={doubtImg} alt="doubt-img" />
              <p>No Posts Found!</p>
              <button onClick={() => setOpen(true)}>Create Post</button>
            </div>
          </div>
        )}

        {/* <DoubtPostModal doubtOpen={doubtOpen} setDoubtOpen={setDoubtOpen} batchId={batchId} /> */}

        {/* <h3>No Doubt Found</h3> */}

        <div>
          <DoubtPrivacyPolicy
            setDoubtPrivacyPolicy={setDoubtPrivacyPolicy}
            doubtPrivacyPolicy={doubtPrivacyPolicy}
          />
        </div>
        <ReportBox />

        <div>
          <DoubtModal
            batchSlug={batchSlug}
            batchId={batchId}
            open={open}
            setOpen={setOpen}
            setIsEdit={setIsEdit}
            isEdit={isEdit}
          />
        </div>
      </div>
    </>
  );
};

export default Doubt;

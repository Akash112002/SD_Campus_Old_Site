import React, { useContext, useEffect, useState } from "react";
import "./Doubt.css";
import CommunityModal from "./CommunityModal";
import CommunityPostModal from "./CommunityPostModal";
import { CoursesData } from "../../../../context/courses/Courses";
import CommunityDetail from "./DoubtDetail";
import doubtImg from "../../../../assets/doubt.png";
import { Toaster } from "react-hot-toast";
import DoubtPrivacyPolicy from "./DoubtPrivacyPolicy";
import Loader from "../../../../components/Loader/Loader";
import ReportBox from "./ReportBox";
import InfiniteScroll from "react-infinite-scroller";
import { Button } from "@mui/material";
import { FaAngleDown } from "react-icons/fa";
import ImgModal from "./ImgModal";
import DoubtDetail from "./DoubtDetail";

const Doubt = ({ batchId, batchSlug, prePurchase }) => {
  //modal state
  const [open, setOpen] = React.useState(false);

  //pagination
  const [page, setPage] = useState(1);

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

  //report
  const [showReport, setShowReport] = useState({ show: false, type: "" });

  //loading
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (batchDoubts) {
      setLoading(false);
    }
  }, [batchDoubts]);

  //api call
  useEffect(() => {
    if (batchId) {
      getBatchDoubts(batchId, page, 6);
    }
  }, [batchId, helperState, page]);

  const [selectedCommunity, setSelectedCommunity] = React.useState(-1);

  const [deleteHelperState, setDeleteHelperState] = useState({
    type: "",
    data: {},
    show: false,
  });
  const [imgopen, setImgopen] = useState(false);
  const [imgsrc, setImgsrc] = useState(-1);
  return (
    <>
      <Toaster />
      <div className="doubt-container">
        {!prePurchase && (
          <DoubtDetail
            setImgsrc={setImgsrc}
            setImgopen={setImgopen}
            deleteHelperState={deleteHelperState}
            setDeleteHelperState={setDeleteHelperState}
            setShowReport={setShowReport}
            setDoubtPrivacyPolicy={setDoubtPrivacyPolicy}
            doubtPrivacyPolicy={doubtPrivacyPolicy}
            doubtOpen={doubtOpen}
            setDoubtOpen={setDoubtOpen}
            batchId={batchId}
            selectedCommunity={selectedCommunity}
            helperState={helperState}
            setHelperState={setHelperState}
          />
        )}
        {/* {showReport?.show && */}
        {!prePurchase && (
          <ReportBox showReport={showReport} setShowReport={setShowReport} />
        )}

        <div>
          {" "}
          <ImgModal imgopen={imgopen} setImgopen={setImgopen} imgsrc={imgsrc} />
        </div>

        {loading ? (
          <Loader />
        ) : batchDoubts?.data?.communities?.length > 0 ? (
          batchDoubts?.data?.communities?.map((item, index) => {
            return (
              <>
                <CommunityPostModal
                  setImgsrc={setImgsrc}
                  setImgopen={setImgopen}
                  deleteHelperState={deleteHelperState}
                  setDeleteHelperState={setDeleteHelperState}
                  prePurchase={prePurchase}
                  setShowReport={setShowReport}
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
              {!prePurchase && (
                <button onClick={() => setOpen(true)}>Create Post</button>
              )}
            </div>
          </div>
        )}
        {batchDoubts?.data?.communities?.length > 6 && (
          <div className="loader-infinite ">
            <Button onClick={() => setPage(page + 1)}>
              Show More <FaAngleDown />
            </Button>{" "}
          </div>
        )}
        {/* <CommunityPostModal doubtOpen={doubtOpen} setDoubtOpen={setDoubtOpen} batchId={batchId} /> */}

        {/* <h3>No Doubt Found</h3> */}

        <div>
          <DoubtPrivacyPolicy
            setDoubtPrivacyPolicy={setDoubtPrivacyPolicy}
            doubtPrivacyPolicy={doubtPrivacyPolicy}
          />
        </div>

        <div>
          {!prePurchase && (
            <CommunityModal
              batchSlug={batchSlug}
              batchId={batchId}
              open={open}
              setOpen={setOpen}
              setIsEdit={setIsEdit}
              isEdit={isEdit}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default Doubt;

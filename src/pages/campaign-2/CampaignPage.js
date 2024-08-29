import React from "react";
import "./CampaignPage.css";
import TopNav from "./components/TopNav/TopNav";
import Navbar from "../campaign-2/components/Navbar/Navbar";

const CampaignPage = () => {
  return (
    <>
      <div>
        <TopNav />
        <Navbar />
      </div>
    </>
  );
};

export default CampaignPage;

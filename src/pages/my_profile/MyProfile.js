import React from "react";
import "./MyProfile.css";
import Wrapper from "../../components/Wrapper/Wrapper";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import profileIcon from "../../assets/profile.png";
import cameraIcon from "../../assets/camera.png";
import { FaRegCircleUser } from "react-icons/fa6";
import { MdAutoStories } from "react-icons/md";
import { MdOutlineCardTravel } from "react-icons/md";
import { MdLogout } from "react-icons/md";
import { HiChevronRight } from "react-icons/hi2";

const MyProfile = () => {
  return (
    <>
      <Navbar />

      <div className="my_profile_wrapper">
        <Wrapper>
          <p style={{ fontWeight: "500", marginTop: "1rem" }}>
            Home {">"} <span className="primary_color">My Profile</span>
          </p>
          <div className="my_profile_container">
            <div className="profile_upper">
              <div className="profile_upload">
                <img
                  src={profileIcon}
                  alt="profile"
                  className="profile_upload_icon"
                />
                <img src={cameraIcon} alt="camera" className="camera_icon" />
              </div>

              <h3>Akash Pandey</h3>
              <p
                style={{
                  fontWeight: "500",
                  color: "var(--textGray)",
                  marginTop: "-10px",
                }}
              >
                000051
              </p>
            </div>
            <div className="profile_lower">
              <div className="lower_profile_box">
                <div
                  style={{ display: "flex", alignItems: "center", gap: "1rem" }}
                >
                  <div className="lower_profile_left">
                    <FaRegCircleUser className="profile_icon" />
                  </div>
                  <div className="lower_profile_mid">
                    <p>Personal Information</p>
                    <p className="lower_descrip">
                      Edit Phone, Email, Profile Name,Address
                    </p>
                  </div>
                </div>

                <div className="lower_profile_right">
                  <HiChevronRight className="profile_icon" />
                </div>
              </div>
              <div className="lower_profile_box">
                <div
                  style={{ display: "flex", alignItems: "center", gap: "1rem" }}
                >
                  {" "}
                  <div className="lower_profile_left">
                    <MdAutoStories className="profile_icon" />
                  </div>
                  <div className="lower_profile_mid">
                    <p>Courses</p>
                    <p className="lower_descrip">See your enrolled courses</p>
                  </div>
                </div>{" "}
                <div className="lower_profile_right">
                  <HiChevronRight className="profile_icon" />
                </div>
              </div>
              <div className="lower_profile_box">
                <div
                  style={{ display: "flex", alignItems: "center", gap: "1rem" }}
                >
                  {" "}
                  <div className="lower_profile_left">
                    <MdOutlineCardTravel className="profile_icon" />
                  </div>
                  <div className="lower_profile_mid">
                    <p>My Purchase</p>
                    <p className="lower_descrip">See your purchases courses</p>
                  </div>
                </div>{" "}
                <div className="lower_profile_right">
                  <HiChevronRight className="profile_icon" />
                </div>
              </div>
              <div className="lower_profile_box">
                <div
                  style={{ display: "flex", alignItems: "center", gap: "1rem" }}
                >
                  <div className="lower_profile_left">
                    <MdLogout className="profile_icon" />
                  </div>
                  <div className="lower_profile_mid">
                    <p>Logout</p>
                  </div>{" "}
                </div>
                <div></div>
              </div>
            </div>
          </div>
        </Wrapper>
      </div>

      <Footer />
    </>
  );
};

export default MyProfile;

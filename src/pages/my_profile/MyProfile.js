import React, { useContext, useEffect } from "react";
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
import { CoursesData } from "../../context/courses/Courses";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

const MyProfile = () => {
  const { myProfile, myProfileData } = useContext(CoursesData)
  const navigate = useNavigate()

  useEffect(() => { myProfile() }, [])
  const handleLogout = () => {
    localStorage.clear();
    localStorage.removeItem("userDetails");
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("token");
    // window.location.reload();
    toast.success('Logged Out')
    setTimeout(() => {
      navigate('/')
    }, 1500)

  };

  return (
    <>
      <Navbar />
      <Toaster />
      <div className="my_profile_wrapper">
        <Wrapper>
          <p style={{ fontWeight: "500", marginTop: "1rem" }}>
            <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Home</span>{">"} <span className="primary_color">My Profile</span>
          </p>
          <div className="my_profile_container">
            <div className="profile_upper">
              <div className="profile_upload">
                <img
                  src={myProfileData?.profilePhoto}
                  alt="profile"
                  className="profile_upload_icon"
                />
                <img src={cameraIcon} alt="camera" className="camera_icon" />
              </div>

              <h3>{myProfileData?.FullName}</h3>
              <p
                style={{
                  fontWeight: "500",
                  color: "var(--textGray)",
                  marginTop: "-10px",
                }}
              >
                {myProfileData?.enrollId}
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
              <div className="lower_profile_box" onClick={() => navigate('/my-courses')}>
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
              <div className="lower_profile_box" onClick={() => navigate('/my-purchase')}>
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
              <div className="lower_profile_box" onClick={handleLogout}>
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

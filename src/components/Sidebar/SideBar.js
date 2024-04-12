import React, { useContext, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Sidebar.css";
import { MdOutlineShoppingCartCheckout } from "react-icons/md";
import { GoHome } from "react-icons/go";
import { GoLinkExternal } from "react-icons/go"
import { MdOutlineAutoStories } from "react-icons/md";
import { PiBookBookmark } from "react-icons/pi";
import { MdRule } from "react-icons/md";
import { GiBookshelf } from "react-icons/gi";
import { RiFileUserLine } from "react-icons/ri";
import { MdOutlineVilla } from "react-icons/md";
import { MdOutlinePayments } from "react-icons/md";
import { MdOutlineAccountBalanceWallet } from "react-icons/md";
import { IoReceiptOutline } from "react-icons/io5";
import { MdOutlinePhone } from "react-icons/md";
import { MdOutlineErrorOutline } from "react-icons/md";
import { MdOutlinePolicy } from "react-icons/md";
import { Link, useNavigate, useParams } from "react-router-dom";
import { CoursesData } from "../../context/courses/Courses";

const SideBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { setSidebarExpanded, isSidebarExpanded } = useContext(CoursesData);
  const { index } = useParams();
  const toggleSidebar = () => {
    setIsOpen(!isOpen);
    setSidebarExpanded(!isSidebarExpanded);
  };


  const navigate = useNavigate();
  return (
    <>
      <div
        className={`sidebar3 ${isSidebarExpanded ? "open" : ""}`}
        style={{ width: isSidebarExpanded ? "270px" : "100px" }}
      >
        {/* <div className="toggle-btn" onClick={toggleSidebar}>
          {isSidebarExpanded ? <FaTimes /> : <FaBars />}
        </div> */}

        {isSidebarExpanded && (
          <ul>
            <li
              // style={{ color: index == 0 ? '#b042f5' : '#000' }}
              onClick={() => {
                navigate("/learning/adhayan/0");
              }}
            >
              <Link style={{ color: index == 0 ? "#b042f5" : "#000" }}>
                {" "}
                <GoHome className="drawer_icon" /> Home
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/course-details/1");
              }}
            >
              <Link style={{ color: index == 1 ? "#b042f5" : "#000" }}>
                {" "}
                <MdOutlineAutoStories className="drawer_icon" /> My Courses
              </Link>
            </li>
            <li
              onClick={() => {
                window.open(
                  "https://exams.sdcampus.com?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp"
                );
              }}
            >
              <Link>
                {" "}
                <PiBookBookmark className="drawer_icon" />
                Test Series <GoLinkExternal className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                window.open(
                  "https://blog.sdcampus.com/?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp"
                );
              }}
            >
              <Link>
                {" "}
                <MdRule className="drawer_icon" />
                Exams <GoLinkExternal className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                window.open("https://store.sdcampus.com/");
              }}
            >
              <Link>
                {" "}
                <MdOutlineShoppingCartCheckout className="drawer_icon" />
                Store <GoLinkExternal className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/library/5");
              }}
            >
              <Link style={{ color: index == 5 ? "#b042f5" : "#000" }}>
                {" "}
                <RiFileUserLine className="drawer_icon" />
                Library
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/shikshak/6");
              }}
            >
              <Link style={{ color: index == 6 ? "#b042f5" : "#000" }}>
                {" "}
                <MdOutlineVilla className="drawer_icon" />
                Shishak
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/refer/7");
              }}
            >
              <Link style={{ color: index == 7 ? "#b042f5" : "#000" }}>
                {" "}
                <MdOutlinePayments className="drawer_icon" />
                Refer Earn
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/wallet/8");
              }}
            >
              <Link style={{ color: index == 8 ? "#b042f5" : "#000" }}>
                {" "}
                <MdOutlineAccountBalanceWallet className="drawer_icon" />
                Wallet
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/feed/9");
              }}
            >
              <Link style={{ color: index == 9 ? "#b042f5" : "#000" }}>
                <IoReceiptOutline className="drawer_icon" />
                Feeds
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/contact-us/10");
              }}
            >
              <Link style={{ color: index == 10 ? "#b042f5" : "#000" }}>
                {" "}
                <MdOutlinePhone className="drawer_icon" />
                Contact US
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/about-us/11");
              }}
            >
              <Link style={{ color: index == 11 ? "#b042f5" : "#000" }}>
                {" "}
                <MdOutlineErrorOutline className="drawer_icon" />
                About US
              </Link>
            </li>
          </ul>
        )}
        {!isSidebarExpanded && (
          <ul>
            <li
              onClick={() => {
                navigate("/learning/adhayan/0");
              }}
            >
              <Link style={{ color: index == 1 ? "#b042f5" : "#000" }}>
                {" "}
                <GoHome className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/course-details/1");
              }}
            >
              <Link style={{ color: index == 2 ? "#b042f5" : "#000" }}>
                {" "}
                <MdOutlineAutoStories className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                window.open(
                  "https://exams.sdcampus.com?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp"
                );
              }}
            >
              <Link style={{ color: index == 3 ? "#b042f5" : "#000" }}>
                {" "}
                <PiBookBookmark className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                window.open(
                  "https://blog.sdcampus.com/?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp"
                );
              }}
            >
              <Link style={{ color: index == 4 ? "#b042f5" : "#000" }}>
                {" "}
                <MdRule className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                window.open("https://store.sdcampus.com/");
              }}
            >
              <Link>
                <MdOutlineShoppingCartCheckout className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/library/5");
              }}
            >
              <Link style={{ color: index == 5 ? "#b042f5" : "#000" }}>
                <RiFileUserLine className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/shikshak/6");
              }}
            >
              <Link style={{ color: index == 6 ? "#b042f5" : "#000" }}>
                {" "}
                <MdOutlineVilla className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/refer/7");
              }}
            >
              <Link style={{ color: index == 7 ? "#b042f5" : "#000" }}>
                {" "}
                <MdOutlinePayments className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/wallet/8");
              }}
            >
              <Link style={{ color: index == 8 ? "#b042f5" : "#000" }}>
                {" "}
                <MdOutlineAccountBalanceWallet className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/feed/9");
              }}
            >
              <Link style={{ color: index == 9 ? "#b042f5" : "#000" }}>
                <IoReceiptOutline className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/contact-us/10");
              }}
            >
              <Link style={{ color: index == 10 ? "#b042f5" : "#000" }}>
                {" "}
                <MdOutlinePhone className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/about-us/11");
              }}
            >
              <Link style={{ color: index == 11 ? "#b042f5" : "#000" }}>
                {" "}
                <MdOutlineErrorOutline className="drawer_icon" />
              </Link>
            </li>
          </ul>
        )}
      </div>
    </>
  );
};

export default SideBar;

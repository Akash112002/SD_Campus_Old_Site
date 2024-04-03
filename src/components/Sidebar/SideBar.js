import React, { useContext, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Sidebar.css";
import { MdOutlineShoppingCartCheckout } from "react-icons/md";
import { GoHome } from "react-icons/go";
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
import { Link, useNavigate } from "react-router-dom";
import { CoursesData } from "../../context/courses/Courses";

const SideBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { setSidebarExpanded, isSidebarExpanded } = useContext(CoursesData);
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
              onClick={() => {
                navigate("/learning/adhayan");
              }}
            >
              <Link>
                {" "}
                <GoHome className="drawer_icon" /> Adhayayan
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/course-details");
              }}
            >
              <Link>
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
                Test Series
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
                Exams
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
                Store
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/library");
              }}
            >
              <Link>
                {" "}
                <RiFileUserLine className="drawer_icon" />
                Library
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/shikshak");
              }}
            >
              <Link>
                {" "}
                <MdOutlineVilla className="drawer_icon" />
                Shishak
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/refer");
              }}
            >
              <Link>
                {" "}
                <MdOutlinePayments className="drawer_icon" />
                Refer Earn
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/wallet");
              }}
            >
              <Link>
                {" "}
                <MdOutlineAccountBalanceWallet className="drawer_icon" />
                Wallet
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/feed");
              }}
            >
              <Link>
                <IoReceiptOutline className="drawer_icon" />
                Feeds
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/contact-us");
              }}
            >
              <Link>
                {" "}
                <MdOutlinePhone className="drawer_icon" />
                Contact US
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/about-us");
              }}
            >
              <Link>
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
                navigate("/learning/adhayan");
              }}
            >
              <Link>
                {" "}
                <GoHome className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/course-details");
              }}
            >
              <Link>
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
              <Link>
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
              <Link>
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
                navigate("/learning/library");
              }}
            >
              <Link>
                <RiFileUserLine className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/shikshak");
              }}
            >
              <Link>
                {" "}
                <MdOutlineVilla className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/refer");
              }}
            >
              <Link>
                {" "}
                <MdOutlinePayments className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/wallet");
              }}
            >
              <Link>
                {" "}
                <MdOutlineAccountBalanceWallet className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/feed");
              }}
            >
              <Link>
                <IoReceiptOutline className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/contact-us");
              }}
            >
              <Link>
                {" "}
                <MdOutlinePhone className="drawer_icon" />
              </Link>
            </li>
            <li
              onClick={() => {
                navigate("/learning/about-us");
              }}
            >
              <Link>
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

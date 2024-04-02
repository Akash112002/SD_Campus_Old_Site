import React, { useState } from "react";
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

const SideBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <div
        className={`sidebar3 ${isOpen ? "open" : ""}`}
        style={{ width: isOpen ? "270px" : "100px" }}
      >
        <div className="toggle-btn" onClick={toggleSidebar}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        {isOpen && (
          <ul>
            <li>
              <a href="#home">
                {" "}
                <GoHome className="drawer_icon" /> Adhayayan
              </a>
            </li>
            <li>
              <a href="#about">
                {" "}
                <MdOutlineAutoStories className="drawer_icon" /> My Courses
              </a>
            </li>
            <li>
              <a href="#">
                {" "}
                <PiBookBookmark className="drawer_icon" />
                Test Series
              </a>
            </li>
            <li>
              <a href="#">
                {" "}
                <MdRule className="drawer_icon" />
                Exams
              </a>
            </li>
            <li>
              <a href="#">
                {" "}
                <MdOutlineShoppingCartCheckout className="drawer_icon" />
                Store
              </a>
            </li>
            <li>
              <a href="#">
                {" "}
                <RiFileUserLine className="drawer_icon" />
                Library
              </a>
            </li>
            <li>
              <a href="#">
                {" "}
                <MdOutlineVilla className="drawer_icon" />
                Shishak
              </a>
            </li>
            <li>
              <a href="#">
                {" "}
                <MdOutlinePayments className="drawer_icon" />
                Refer Earn
              </a>
            </li>
            <li>
              <a href="#">
                {" "}
                <MdOutlineAccountBalanceWallet className="drawer_icon" />
                Wallet
              </a>
            </li>
            <li>
              <a href="#">
                <IoReceiptOutline className="drawer_icon" />
                Feeds
              </a>
            </li>
            <li>
              <a href="#">
                {" "}
                <MdOutlinePhone className="drawer_icon" />
                Contact US
              </a>
            </li>
            <li>
              <a href="#">
                {" "}
                <MdOutlineErrorOutline className="drawer_icon" />
                About US
              </a>
            </li>
          </ul>
        )}
        {!isOpen && (
          <ul>
            <li>
              <a href="#home">
                {" "}
                <GoHome className="drawer_icon" />
              </a>
            </li>
            <li>
              <a href="#home">
                {" "}
                <MdOutlineAutoStories className="drawer_icon" />{" "}
              </a>
            </li>
            <li>
              <a href="#about">
                {" "}
                <PiBookBookmark className="drawer_icon" />
              </a>
            </li>
            <li>
              <a href="#about">
                {" "}
                <MdRule className="drawer_icon" />
              </a>
            </li>
            <li>
              <a href="#">
                <MdOutlineShoppingCartCheckout className="drawer_icon" />
              </a>
            </li>
            <li>
              <a href="#">
                <RiFileUserLine className="drawer_icon" />
              </a>
            </li>
            <li>
              <a href="#">
                {" "}
                <MdOutlineVilla className="drawer_icon" />
              </a>
            </li>
            <li>
              <a href="#">
                {" "}
                <MdOutlinePayments className="drawer_icon" />
              </a>
            </li>
            <li>
              <a href="#">
                {" "}
                <MdOutlineAccountBalanceWallet className="drawer_icon" />
              </a>
            </li>
            <li>
              <a href="#">
                {" "}
                <IoReceiptOutline className="drawer_icon" />
              </a>
            </li>
            <li>
              <a href="#">
                {" "}
                <MdOutlinePhone className="drawer_icon" />
              </a>
            </li>
            <li>
              <a href="#">
                {" "}
                <MdOutlineErrorOutline className="drawer_icon" />
              </a>
            </li>
          </ul>
        )}
      </div>
    </>
  );
};

export default SideBar;

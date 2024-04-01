import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Sidebar.css";

const SideBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <div className={`sidebar3 ${isOpen ? "open" : ""}`} style={{ width: isOpen ? '350px' : '100px' }}>
        <div className="toggle-btn" onClick={toggleSidebar}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        {isOpen && <ul>
          <li>
            <a href="#home"> icon - Adhayayan</a>
          </li>
          <li>
            <a href="#about">My Courses</a>
          </li>
          <li>
            <a href="#">Services</a>
          </li>
          <li>
            <a href="#">Contact</a>
          </li>
        </ul>}
        {!isOpen && <ul>
          <li>
            <a href="#home"> icon </a>
          </li>
          <li>
            <a href="#about">icon</a>
          </li>
          <li>
            <a href="#">icon</a>
          </li>
          <li>
            <a href="#">icon</a>
          </li>
        </ul>}
      </div>
    </>
  );
};

export default SideBar;

import React, { useState } from "react";
import "./DropdownOption.css";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { NavLink } from "react-router-dom";

const DropdownOption = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };
  return (
    <>
      <div className="dropdown">
        <button onClick={toggleDropdown} className="dropdown-button">
          Explore Exam <ArrowDropDownIcon />
        </button>
        {isOpen && (
          <div className="dropdown-content">
            <NavLink to="/railway"> Railway</NavLink>
            <a href="/">SSC </a>
            <a href="/">Civil Exams</a>
            <a href="/">Banking</a>
            <a href="/">Defence </a>
            <a href="/">Teaching Exam</a>
            <a href="/">Police</a>
            <a href="/">Govt Job Exams </a>
          </div>
        )}
      </div>
    </>
  );
};

export default DropdownOption;

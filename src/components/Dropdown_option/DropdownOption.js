import React, { useState } from "react";
import "./DropdownOption.css";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { NavLink } from "react-router-dom";

const DropdownOption = ({
  selectedCategory,
  setSelectedCategory,
  category,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };
  // console.log("categoryList", category);
  return (
    <>
      <div className="dropdown">
        <button onClick={toggleDropdown} className="dropdown-button">
          {selectedCategory != "" ? selectedCategory : "Explore Exams"}{" "}
          <ArrowDropDownIcon />
        </button>
        {isOpen && (
          <div className="dropdown-content">
            {/* <NavLink to="/railway">Railway </NavLink> */}
            {/* {category?.data?.map((item, index) => { */}
            <NavLink
              to="/railway"
              onClick={() => setSelectedCategory("Railway")}
            >
              {"Railway"}{" "}
            </NavLink>
            <NavLink to="/railway" onClick={() => setSelectedCategory("SSC")}>
              {"SSC"}{" "}
            </NavLink>
            <NavLink
              to="/railway"
              onClick={() => setSelectedCategory("Civil Exams")}
            >
              {"Civil Exams"}{" "}
            </NavLink>
            <NavLink
              to="/railway"
              onClick={() => setSelectedCategory("Banking")}
            >
              {"Banking"}{" "}
            </NavLink>
            <NavLink
              to="/railway"
              onClick={() => setSelectedCategory("Defence")}
            >
              {"Defence"}{" "}
            </NavLink>

            <NavLink
              to="/railway"
              onClick={() => setSelectedCategory("Teaching Exam")}
            >
              {"Teaching Exam"}{" "}
            </NavLink>

            <NavLink
              to="/railway"
              onClick={() => setSelectedCategory("Police")}
            >
              {"Police"}{" "}
            </NavLink>

            <NavLink
              to="/railway"
              onClick={() => setSelectedCategory("Govt Job Exams")}
            >
              {"Govt Job Exams"}{" "}
            </NavLink>

            {/* })} */}
          </div>
        )}
      </div>
    </>
  );
};

export default DropdownOption;

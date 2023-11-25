import React, { useState } from "react";
import "./DropdownOption.css";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { NavLink } from "react-router-dom";

const DropdownOption = ({ selectedCategory, setSelectedCategory, category }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };
  console.log('categoryList', category)
  return (
    <>
      <div className="dropdown">
        <button onClick={toggleDropdown} className="dropdown-button">
          {selectedCategory != "" ? selectedCategory : 'Explore Category'} <ArrowDropDownIcon />
        </button>
        {isOpen && (
          <div className="dropdown-content">
            {/* <NavLink to="/railway">Railway </NavLink> */}
            {category?.data?.map((item, index) => {
              return <NavLink to="/railway" onClick={() => setSelectedCategory(item?.name)}>{item?.name} </NavLink>

            })}

          </div>
        )}
      </div>
    </>
  );
};

export default DropdownOption;

import React, { useState } from "react";
import "./DropdownOption.css";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { NavLink, useNavigate } from "react-router-dom";

const DropdownOption = ({
  selectedCategory,
  setSelectedCategory,
  category,
  campaign,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const navigate = useNavigate();
  return (
    <>
      <div className="dropdown">
        <button
          onClick={toggleDropdown}
          className="dropdown-button"
          style={{
            color: campaign ? "rgba(10, 75, 122, 1)" : "",
            borderColor: campaign ? "rgba(10, 75, 122, 1)" : "",
          }}
        >
          {selectedCategory != "" && selectedCategory !== "All"
            ? selectedCategory
            : "All Courses"}{" "}
          <ArrowDropDownIcon className="arrow_down" />
        </button>
        {isOpen && (
          <div className="dropdown-content">
            {/* <NavLink to="/railway">Railway </NavLink> */}
            {category?.data?.map((item, index) => {
              return (
                <div
                  key={index}
                  // to={`/category/${item?.name}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setSelectedCategory(item?.name);
                    navigate(
                      `/${item?.slug !== "" ? item?.slug : "category"}`,
                      { state: { id: item?.id, name: item?.name } }
                    );
                  }}
                >
                  {item?.name}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};

export default DropdownOption;

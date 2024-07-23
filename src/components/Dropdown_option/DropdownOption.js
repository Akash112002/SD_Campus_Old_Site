import React, { useContext, useEffect, useState } from "react";
import "./DropdownOption.css";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { NavLink, useNavigate } from "react-router-dom";
import { CoursesData } from "../../context/courses/Courses";
import { selectClasses } from "@mui/material";
import { pushToDataLayer } from "../../gtm/gtm";

const DropdownOption = ({
  selectedCategory,
  setSelectedCategory,
  category,
  from,
  campaign,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const { setDropDownCategory, setSelectedCategoryId } =
    useContext(CoursesData);
  useEffect(() => {
    // setDropDownCategory('')
    // setSelectedCategory('')
  }, []);

  const navigate = useNavigate();
  return (
    <>
      <div className="dropdown">
        {/* {selectedCategory != "" && selectedCategory !== "All"
          ? selectedCategory
          : "All Courses"}{" "} */}
        <button
          onClick={toggleDropdown}
          className="dropdown-button"
          style={{
            color: campaign ? "rgba(10, 75, 122, 1)" : "",
            borderColor: campaign ? "rgba(10, 75, 122, 1)" : "",
          }}
        >
          {selectedCategory != "" &&
            selectedCategory !== "All" &&
            selectedCategory !== null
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
                    console.log({
                      event: "select_stream",
                      current_stream: item?.name,
                      current_stream_id: item?.id,

                      ecommerce: {


                      },
                    })
                    pushToDataLayer({
                      ecommerce: null, // Clear the previous ecommerce object.
                    });
                    pushToDataLayer({
                      event: "select_stream",
                      current_stream: item?.name,
                      current_stream_id: item?.id,

                      ecommerce: {


                      },
                    });

                    setSelectedCategory(item?.name);
                    setSelectedCategoryId(item?.id);
                    setDropDownCategory(item?.slug);
                    toggleDropdown();
                    localStorage.setItem("currentCategoryName", item?.name);
                    localStorage.setItem("currentCategoryId", item?.id);
                    localStorage.setItem("currentCategorySlug", item?.slug);
                    if (from == "after-login") {
                      setSelectedCategoryId(item?.id);
                      setDropDownCategory(item?.slug);
                      navigate(
                        `/learning/${item?.slug !== "" ? item?.slug : "category"}`,
                        { state: { id: item?.id, name: item?.name } }
                      );
                    } else {
                      navigate(
                        `/${item?.slug !== "" ? item?.slug : "category"}`,
                        { state: { id: item?.id, name: item?.name } }
                      );
                    }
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

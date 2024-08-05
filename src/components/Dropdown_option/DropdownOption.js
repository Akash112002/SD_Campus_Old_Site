import React, { useContext, useEffect, useState, useRef } from "react";
import "./DropdownOption.css";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { NavLink, useNavigate } from "react-router-dom";
import { CoursesData } from "../../context/courses/Courses";
import { selectClasses } from "@mui/material";
import { pushToDataLayer } from "../../gtm/gtm";
import { FaAngleRight } from "react-icons/fa6";
import img1 from "../../assets/img1.png";
import img2 from "../../assets/img2.png";
import img3 from "../../assets/img3.png";
import img4 from "../../assets/img4.png";
import { FaAngleDown } from "react-icons/fa6";

const DropdownOption = ({
  selectedCategory,
  setSelectedCategory,
  category,
  from,
  campaign,
}) => {
  const contentEl = useRef();
  const [isOpen, setIsOpen] = useState(false);
  const [show, setShow] = useState(false);

  const submenu = ["BPSC", "UTET", "JBT", "BPSC TRE", "UPTET"];

  const divRef = useRef(null);

  const handleClickOutside = (event) => {
    if (divRef.current && !divRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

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
      <div className="dropdown" ref={divRef}>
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
            {/* {category?.data?.map((item, index) => {
              return (
                <div
                  key={index}
                  // to={`/category/${item?.name}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    pushToDataLayer({
                      ecommerce: null, // Clear the previous ecommerce object.
                    });
                    pushToDataLayer({
                      event: "select_stream",
                      isLoggedIn: localStorage?.getItem("isLoggedIn"),
                      current_stream: item?.name,
                      current_stream_id: item?.id,

                      ecommerce: {},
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
                        `/learning/${
                          item?.slug !== "" ? item?.slug : "category"
                        }`,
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
            })} */}

            <div className="explore-container">
              {" "}
              <div className="explore_left">
                <div
                  className="explore-left-inner"
                  onClick={() => setShow(!show)}
                >
                  <div>
                    {" "}
                    <div>
                      {" "}
                      <img src={img1} alt="img" />
                    </div>
                    <div className="explore-mid">
                      <h2>Teachers Exams</h2>
                      <p>BPSC,UTET,DSSSB,</p>
                    </div>
                  </div>

                  <div>
                    {show ? (
                      <FaAngleDown className="explore-icon" />
                    ) : (
                      <FaAngleRight className="explore-icon" />
                    )}
                  </div>
                </div>
                {/* <div className="explore_right">
                  <div className="explore-right-inner">
                    {submenu.map((item, index) => (
                      <p key={index}>{item}</p>
                    ))}
                  </div>
                </div> */}
                <div>
                  {" "}
                  <div
                    className="explore-right-inner-phone"
                    style={{
                      height: show
                        ? contentEl.current.scrollHeight + 20
                        : "0px",
                      overflow: "hidden",
                      padding: show ? "10px" : "0px",
                    }}
                    ref={contentEl}
                  >
                    {submenu.map((item, index) => (
                      <p key={index}>{item}</p>
                    ))}
                  </div>
                </div>

                <p
                  style={{
                    border: "1px solid #dfdfdf",
                    opacity: "50%",
                  }}
                ></p>
                <div
                  className="explore-left-inner"
                  onClick={() => setShow(!show)}
                >
                  <div>
                    {" "}
                    <div>
                      {" "}
                      <img src={img2} alt="img" />
                    </div>
                    <div className="explore-mid">
                      <h2>School Entrance Exams </h2>
                      <p>BPSC,UTET,DSSSB,</p>
                    </div>
                  </div>

                  <div>
                    <FaAngleRight className="explore-icon" />
                  </div>
                </div>
                <p
                  style={{
                    border: "1px solid #dfdfdf",
                    opacity: "50%",
                  }}
                ></p>

                <div
                  className="explore-left-inner"
                  onClick={() => setShow(!show)}
                >
                  <div>
                    {" "}
                    <div>
                      {" "}
                      <img src={img3} alt="img" />
                    </div>
                    <div className="explore-mid">
                      <h2>UGC NET Exams</h2>
                      <p>BPSC,UTET,DSSSB,</p>
                    </div>
                  </div>

                  <div>
                    <FaAngleRight className="explore-icon" />
                  </div>
                </div>
                <p
                  style={{
                    border: "1px solid #dfdfdf",
                    opacity: "50%",
                  }}
                ></p>
                <div
                  className="explore-left-inner"
                  onClick={() => setShow(!show)}
                >
                  <div>
                    {" "}
                    <div>
                      {" "}
                      <img src={img4} alt="img" />
                    </div>
                    <div className="explore-mid">
                      <h2>competitive Exams</h2>
                      <p>BPSC,UTET,DSSSB,</p>
                    </div>
                  </div>

                  <div>
                    <FaAngleRight className="explore-icon" />
                  </div>
                </div>
              </div>
              <div className="explore_right">
                <div className="explore-right-inner">
                  {submenu.map((item, index) => (
                    <p key={index}>{item}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default DropdownOption;

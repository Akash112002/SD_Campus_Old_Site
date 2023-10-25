import React, { useState } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { NavLink } from "react-router-dom";
import Wrapper from "../Wrapper/Wrapper";
// import MenuIcon from "@mui/icons-material/Menu";
import gift from "../../assets/gift.png";

const Navbar = () => {
  const [menuOpen, setOpenMenu] = useState(false);
  const menuOptions = [
    { title: "Courses", path: "/courses" },
    { title: "Test Series", path: "/testseries" },
    { title: "Prev. Papers", path: "/papers" },
    { title: "Currrent Affair", path: "/currentAffair" },
    { title: "More", path: "/menu", icon: ArrowDropDownIcon },
  ];
  return (
    <>
      <nav>
        <div className="left_section">
          <div className="logo">
            <img src={logo} alt="logo"></img>
          </div>
          <div className="explore_exam_btn">
            <p>
              Explore Exam <ArrowDropDownIcon />
            </p>
          </div>
        </div>

        <div className="hamburger" onClick={() => setOpenMenu(!menuOpen)}>
          {/* <MenuIcon style={{ fontSize: "30px" }} /> */}
        </div>
        <div className="menu_items">
          <ul className={menuOpen ? "open" : ""}>
            {menuOptions.map((item, index, icon) => (
              <li key={index}>
                <NavLink className="title" to={item.path} icon={icon}>
                  {item.title}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="right_section">
          <div className="search">
            <SearchIcon />
          </div>
          <div className="gift">
            <img src={gift} alt="" />
          </div>
          <div className="login_signup">
            <p>Login / Signup</p>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;

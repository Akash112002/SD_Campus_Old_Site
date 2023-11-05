import React, { useEffect, useState } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import SearchIcon from "@mui/icons-material/Search";
import { NavLink } from "react-router-dom";
import gift from "../../assets/gift.png";
import DropdownOption from "../Dropdown_option/DropdownOption";
import hamburgerMenu from "../../assets/hamburger.png";
import { MdOutlineShoppingCartCheckout } from "react-icons/md";

const Navbar = () => {
  const [menuOpen, setOpenMenu] = useState(false);
  const menuOptions = [
    { title: "Courses", path: "/courses" },
    { title: "Test Series", path: "/testseries" },
    { title: "Prev. Papers", path: "/papers" },
    { title: "Currrent Affair", path: "/currentAffair" },
    { title: "More", path: "/menu", icon: ArrowDropDownIcon },
  ];
  // useEffect(() => {
  //   if (window.location.pathname !== '/login') setFromLogin(false)

  // }, [fromLogin])
  return (
    <>
      <nav>
        <div className="left_section">
          <div className="logo">
            <NavLink className="title" to="/">
              <img src={logo} alt="logo"></img>
            </NavLink>
          </div>
          <div className="explore_exam_btn">
            <DropdownOption />
          </div>
        </div>

        <div className="hamburger" onClick={() => setOpenMenu(!menuOpen)}>
          {/* <HiMenu style={{ fontSize: "35px" }} /> */}
          <img src={hamburgerMenu} alt="hamburgermenu" />
        </div>

        <ul className={menuOpen ? "open" : ""}>
          {menuOptions.map((item, index, icon) => (
            <li key={index}>
              <NavLink className="title" to={item.path} icon={icon}>
                {item.title}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="right_section">
          <div className="search">
            <SearchIcon />
          </div>
          <div className="nav_store">
            <MdOutlineShoppingCartCheckout className="store_icon" />
            Store
          </div>
          <div className="gift">
            <img src={gift} alt="" />
          </div>
          <div className="login_signup">
            <NavLink className="login_link" to="/login">
              <p>Login / Signup</p>
            </NavLink>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;

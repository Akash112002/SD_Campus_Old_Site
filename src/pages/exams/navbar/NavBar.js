import React, { useContext, useEffect, useState } from "react";
import "./NavBar.css";
import hamburgerMenu from "../../../assets/hamburger.png";
import logo from "../../../assets/logo.png";
import { NavLink } from "react-router-dom";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import Popover from "@mui/material/Popover";
import Typography from "@mui/material/Typography";
import SearchIcon from "@mui/icons-material/Search";
import { CoursesData } from "../../../context/courses/Courses";
import { MdOutlineArrowDropDown } from "react-icons/md";

const NavBar = () => {
  const { getAllCategory } = useContext(CoursesData);

  useEffect(() => {
    getAllCategory();
  }, []);

  const [menuOpen, setOpenMenu] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSearchClick = () => {
    setIsExpanded(!isExpanded);
  };

  const token = localStorage.getItem("token");
  // console.log('token', token)

  //Popover
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const menuOptions = [
    { title: "Courses", path: "/courses", icon: null },
    { title: "Test Series", path: "/testseries", icon: null },
    {
      title: "Exams",
      hasDropdown: true,

      //       icon: <MdOutlineArrowDropDown />,
    },
  ];

  let isLoggedIn = localStorage.getItem("isLoggedIn");
  const userDetails = isLoggedIn
    ? JSON.parse(localStorage.getItem("userDetails"))
    : "";
  // const userDetails = ''
  const handleLogout = () => {
    localStorage.removeItem("userDetails");
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <>
      <nav className="navbar">
        <div className="left_section">
          <div className="hamburger">
            <img src={hamburgerMenu} alt="hamburgermenu" />
          </div>
          <div className="logo">
            <NavLink className="title" to="/">
              <img src={logo} alt="logo"></img>
            </NavLink>
          </div>
        </div>

        <div className="menu_section">
          <ul className={menuOpen ? "open" : ""}>
            {menuOptions.map((item, index) => (
              <>
                <>
                  <li
                    key={index}
                    style={{ display: "flex", alignItems: "center" }}
                  >
                    <NavLink className="title" to={item.path}>
                      {item.title}
                    </NavLink>

                    {item.hasDropdown && (
                      <div
                        style={{
                          marginLeft: "-12px",
                          color: "var(--secondaryColor)",
                          marginTop: "5px",
                          cursor: "pointer",
                        }}
                      >
                        {" "}
                        <MdOutlineArrowDropDown />
                      </div>
                    )}

                    {/* <div
                      style={{
                        cursor: "pointer",
                        color: "var(--secondaryColor)",
                      }}
                    >
                      {item?.icon ? item.icon : null}
                    </div> */}
                  </li>
                </>
              </>
            ))}
          </ul>
        </div>

        <div className="right_section">
          <div className="exams_search">
            <SearchIcon />
          </div>

          {!isLoggedIn && (
            <div className="login_signup">
              <NavLink className="login_link" to="/login">
                <p>Login | Signup</p>
              </NavLink>
            </div>
          )}

          {userDetails && (
            <>
              <AccountCircleIcon
                aria-describedby={id}
                variant="contained"
                onClick={handleClick}
                sx={{ fontSize: 30, cursor: "pointer" }}
              />{" "}
            </>
          )}
          <div>
            <Popover
              id={id}
              open={open}
              anchorEl={anchorEl}
              onClose={handleClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
            >
              <Typography sx={{ p: 2 }}>
                {" "}
                {userDetails?.FullName?.split(" ")[0]}
              </Typography>
              {isLoggedIn !== null && (
                <div className="login_signup" onClick={() => handleLogout()}>
                  <p>Logout</p>
                </div>
              )}
            </Popover>
          </div>
        </div>
      </nav>
    </>
  );
};

export default NavBar;

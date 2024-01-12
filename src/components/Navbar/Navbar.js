import React, { useContext, useEffect, useState } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import SearchIcon from "@mui/icons-material/Search";
import { NavLink, useNavigate } from "react-router-dom";
import DropdownOption from "../Dropdown_option/DropdownOption";
import hamburgerMenu from "../../assets/hamburger.png";
import { MdOutlineShoppingCartCheckout } from "react-icons/md";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { CoursesData } from "../../context/courses/Courses";
import Popover from "@mui/material/Popover";
import Typography from "@mui/material/Typography";
import { MdOutlineArrowDropDown } from "react-icons/md";

const Navbar = () => {
  const {
    getAllCategory,
    category,
    selectedCategory,
    setSelectedCategory,
    categoryBlogs,
    getBlogs,
  } = useContext(CoursesData);

  useEffect(() => {
    getAllCategory();
    getBlogs();
  }, []);

  const [menuOpen, setOpenMenu] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMenuOpen, setMenuOpen] = useState(false);

  const handleExamClick = () => {
    setMenuOpen(!isMenuOpen);
  };

  const handleHover = () => {
    setMenuOpen(true);
  };
  const handleLeave = () => {
    setMenuOpen(false);
  };

  // const handleSearchClick = () => {
  //   setIsExpanded(!isExpanded);
  // };

  const token = localStorage.getItem("token");
  // console.log('token', token)
  const details = JSON.parse(localStorage.getItem("details"));
  const name = details?.name;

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
    {
      title: "Test Series",
      path: "https://exams.sdcampus.com?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp",
      icon: null,
    },
    {
      title: "Store",
      path: token
        ? `https://store.sdcampus.com/?token=${token}&utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp`
        : `https://store.sdcampus.com/?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp`,
      icon: <MdOutlineShoppingCartCheckout size={18} />,
    },
  ];

  const navigate = useNavigate();
  var previousPageURL = document.referrer;
  // console.log("PREVIOS", previousPageURL)
  let isLoggedIn = localStorage.getItem("isLoggedIn");
  const userDetails = isLoggedIn
    ? JSON.parse(localStorage.getItem("userDetails"))
    : "";
  // const userDetails = ''
  const handleLogout = () => {
    localStorage.clear();
    localStorage.removeItem("userDetails");
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("token");
    window.location.reload();
  };
  // console.log(isLoggedIn)
  return (
    <>
      <nav className="navbar">
        <div className="left_section">
          <div className="hamburger" onClick={() => setOpenMenu(!menuOpen)}>
            {/* <HiMenu style={{ fontSize: "35px" }} /> */}
            <img src={hamburgerMenu} alt="hamburgermenu" />
          </div>
          <div className="logo">
            <NavLink className="title" to="/">
              <img src={logo} alt="logo"></img>
            </NavLink>
          </div>
          <div className="explore_exam_btn">
            <DropdownOption
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              category={category}
            />
          </div>
        </div>

        <div className="right_section">
          <div className="search_container">
            <div className={`search-box ${isExpanded ? "expanded" : ""}`}>
              {/* <input type="text" placeholder="Search..." /> */}
            </div>
            {/* <div className="search-icon" onClick={handleSearchClick}>
              <SearchIcon />
            </div> */}
          </div>
          <div className="menu_section">
            <ul className={menuOpen ? "open" : ""}>
              {menuOptions.map((item, index) => (
                <>
                  {item.title == "Store" && "Search" ? (
                    <>
                      <li
                        style={{
                          display: "flex",
                          alignItems: "center",
                          marginLeft: "10px",
                          cursor: "pointer",
                          color: "var(--secondaryColor)",
                          fontWeight: "600",
                        }}
                        className="hover_menu li_exams mobile_li"
                        onClick={handleExamClick}
                        onMouseEnter={handleHover}
                      >
                        Exams <MdOutlineArrowDropDown />
                      </li>

                      {isMenuOpen && (
                        <div
                          className="dropdown_menus"
                          onMouseLeave={handleLeave}
                        >
                          {categoryBlogs?.map((item, index) => {
                            return (
                              <div className="menu-items">
                                <p>{item.title}</p>
                                {item.data.map((item2, index2) => {
                                  return (
                                    <div
                                      key={index2}
                                      onClick={() =>
                                        navigate(
                                          `/exams/${item2?.category?.slug}/${item2?.slug}`,
                                          {
                                            state: {
                                              id: item2?.id,
                                            },
                                          }
                                        )
                                      }
                                    >
                                      {item2.title}
                                    </div>
                                  );
                                })}
                              </div>
                            );
                          })}
                        </div>
                      )}
                      <li key={index} className="mobile_li">
                        <div className="store_icon">
                          {item?.icon ? item.icon : null}
                        </div>
                        <NavLink
                          className="title"
                          to={item.path}
                          target="_blank"
                        >
                          {item.title}
                        </NavLink>
                      </li>
                      {/* <li>
                        <div className="mobile_search">
                          <input type="text" placeholder="Search here..." />
                        </div>
                      </li> */}
                    </>
                  ) : (
                    <li key={index}>
                      <div>{item?.icon ? item.icon : null}</div>
                      <NavLink className="title" to={item.path} target="_blank">
                        {item.title}
                      </NavLink>
                    </li>
                  )}
                </>
              ))}
            </ul>
          </div>
          {/* 
          <div className="menu_section">
            <ul className={menuOpen ? "open" : ""}>
              {menuOptions.map((item, index) => (
                <>
                  <li key={index}>
                    <div>{item?.icon ? item.icon : null}</div>
                    <NavLink className="title" to={item.path}>
                      {item.title}
                    </NavLink>
                  </li>
                </>
              ))}
            </ul>
          </div> */}

          <NavLink
            to={
              token
                ? `https://store.sdcampus.com/?token=${token}&utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp`
                : // ? `http://localhost:3001?token=${token}&utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp`
                `https://store.sdcampus.com/?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp`
            }
            // to={token ? `http://localhost:3000/${token}` : "http://localhost:3000/"}
            target="_blank"
          >
            <div className="nav_store">
              <MdOutlineShoppingCartCheckout className="store_icon" />
              <span> Store</span>
            </div>
          </NavLink>

          {!isLoggedIn && (
            <div className="login_signup">
              <NavLink className="login_link" to={`/login?ref=${window.location.href}`}>
                <p className="reg_btn">Login/SignUp</p>
              </NavLink>
            </div>
          )}
          {isLoggedIn !== null && (
            <>
              <div
                aria-describedby={id}
                onClick={handleClick}
                style={{
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                }}
              >
                <AccountCircleIcon
                  aria-describedby={id}
                  variant="contained"
                  onClick={handleClick}
                  sx={{ fontSize: 30, cursor: "pointer" }}
                />{" "}
                <p style={{ fontWeight: "500" }}>
                  {" "}
                  {name ? name?.split(" ")[0] : "Me"}
                </p>
              </div>
              {/* <div className="login_signup" onClick={() => handleLogout()}>
                <NavLink className="login_link" >
                  <p className="reg_btn">Logout</p>
                </NavLink>
              </div> */}
            </>
          )}

          {/* {userDetails && (
            <>
              <AccountCircleIcon
                aria-describedby={id}
                variant="contained"
                onClick={handleClick}
                sx={{ fontSize: 30, cursor: "pointer" }}
              />{" "}
            </>
          )} */}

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
              <Typography sx={{ p: 2, fontWeight: "500" }}>
                {name ? name?.split(" ")[0] : "Me"}
              </Typography>
              <Typography sx={{ p: 2, fontWeight: "500" }}>
                My Profile
              </Typography>
              <Typography sx={{ p: 2, fontWeight: "500" }} onClick={() => navigate('/my-courses')}>
                My Courses
              </Typography>
              {isLoggedIn !== null && (
                <div className="login_signup" onClick={() => handleLogout()}>
                  <p style={{ color: "#fff" }}>Logout</p>
                </div>
              )}
            </Popover>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;

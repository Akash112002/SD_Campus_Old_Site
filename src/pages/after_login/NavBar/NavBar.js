import React, { useContext, useEffect, useState, useRef } from "react";
import "./NavBar.css";
import logo from "../../../assets/logo.png";
import SearchIcon from "@mui/icons-material/Search";
import { NavLink, useNavigate } from "react-router-dom";
import DropdownOption from ".././../../components/Dropdown_option/DropdownOption";
import hamburgerMenu from "../../../assets/hamburger.png";
import { MdOutlineShoppingCartCheckout } from "react-icons/md";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { CoursesData } from "../../../context/courses/Courses";
import Popover from "@mui/material/Popover";
import Typography from "@mui/material/Typography";
import toast from "react-hot-toast";
import Search_Popup from "../../../components/Search/Search_Popup";
import { IoIosNotificationsOutline } from "react-icons/io";
import { FaBars, FaTimes } from "react-icons/fa";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import Badge from "@mui/material/Badge";
import Stack from "@mui/material/Stack";
import MobileSidebar from "../../../components/Sidebar/MobileSidebar";

const NavBar = ({ from }) => {
  const {
    getAllCategory,
    category,
    selectedCategory,
    setSelectedCategory,
    categoryBlogs,
    getBlogs,
    getSearch,
    searchResult,
    stickyNav,
    notifications,
    getNotification,
    updateIsRead,
  } = useContext(CoursesData);

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    getAllCategory();
    getNotification();
    // getBlogs();
  }, []);

  //reading notification
  const handleNotificationRead = (id) => {
    updateIsRead(id);
  };

  const [menuOpen, setOpenMenu] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  // const [isMenuOpen, setMenuOpen] = useState(false);
  // const [openSearchInput, setOpenSearchInput] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [isClicked, setIsClicked] = useState(false);

  const [isVisible, setIsVisible] = useState(false);
  const popupRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setIsVisible(false);
      }
    };

    document.body.addEventListener("click", handleClickOutside);

    return () => {
      document.body.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
    getNotification();
  };

  const handleClickOutside = () => {
    setIsVisible(false);
  };

  // const handleExamClick = () => {
  //   setMenuOpen(!isMenuOpen);
  // };

  // const handleHover = () => {
  //   setMenuOpen(true);
  // };
  // const handleLeave = () => {
  //   setMenuOpen(false);
  // };

  const handleSearchClick = () => {
    if (searchText == "") {
      setIsExpanded(!isExpanded);
    } else {
      getSearch(searchText);
    }
  };

  const handleSearch = (e) => {
    const { value } = e.target;
    setSearchText(value);
    if (searchResult !== "") {
      getSearch(value);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      if (searchResult == "") {
        toast("Enter Something");
      } else {
        navigate(`/search/${searchText}`);

        getSearch(searchText);
      }
    }
  };

  const token = localStorage.getItem("token");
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

  const navigate = useNavigate();
  var previousPageURL = document.referrer;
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
    navigate("/login");
  };
  const { setSidebarExpanded, isSidebarExpanded } = useContext(CoursesData);
  const toggleSidebar = () => {
    setSidebarExpanded(!isSidebarExpanded);
  };

  return (
    <>
      <nav className="navbar1" style={{ position: "sticky" }}>
        <div className="sidebar-toggle-button" onClick={toggleSidebar}>
          {/* {isSidebarExpanded ? <FaTimes /> : <FaBars />} */}
        </div>
        <div className="left_section">
          {from !== "after-login" && (
            <div
              className="hamburger hamnew"
              onClick={() => setOpenMenu(!menuOpen)}
            >
              {/* <HiMenu style={{ fontSize: "35px" }} /> */}
              <img src={hamburgerMenu} alt="hamburgermenu" />
            </div>
          )}

          <div className="mob-sidebar">
            {" "}
            <MobileSidebar />
          </div>
          <div className="logo">
            <NavLink className="title newlogo" to="/">
              <img src={logo} alt="logo"></img>
            </NavLink>
          </div>
          <div className="explore_exam_btn">
            <DropdownOption
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              category={category}
              from={from}
            />
          </div>
        </div>

        <div className="right_section">
          {/* <div className="search_container" style={{ width: "230px" }}>
            <div className="search-box">
              <input
                type="text"
                placeholder="Search..."
                onChange={handleSearch}
                onClick={() => setIsOpen(!isOpen)}
                onKeyDown={handleKeyPress}
              />
            </div>
            <div
              className={`search-iconn  ${isExpanded ? "expanded-icon " : ""}`}
              onClick={() => {
                handleSearchClick();
                setIsOpen(!isOpen);
                setIsClicked(!isClicked);
              }}
            >
              <SearchIcon />
            </div>
          </div> */}

          <div className="notification-dropdown-container">
            <div className="menu_section" onClick={toggleVisibility}>
              <ul>
                <li>
                  {/* <IoIosNotificationsOutline size={23} className="noti_icon" /> */}
                  <Stack spacing={2} direction="row">
                    <Badge
                      badgeContent={
                        notifications?.filter((i) => !i?.isRead)?.length
                      }
                      // badgeContent="4"
                      color="secondary"
                    >
                      <NotificationsNoneIcon
                        color="action"
                        className="noti_icon"
                        style={{ fontSize: "1.8rem" }}
                      />
                    </Badge>
                  </Stack>
                </li>
              </ul>
            </div>
            {isVisible && (
              <div
                className="notification-dropdown"
                onClick={handleClickOutside}
                // ref={popupRef}
              >
                <ul>
                  {notifications?.length > 0 ? (
                    notifications?.map((item, index) => {
                      return (
                        <>
                          <li
                            key={index}
                            style={{
                              backgroundColor: item?.isRead ? "" : "#f5e6fe",
                              borderLeft: item?.isRead
                                ? ""
                                : "2px solid var(--secondaryColor)",
                            }}
                            onClick={() => {
                              handleNotificationRead(item?.id);
                            }}
                          >
                            <span
                              style={{
                                fontWeight: "600",
                                marginBottom: "10px",
                                display: "block",
                              }}
                              className="noti-ttile"
                            >
                              {item?.title}{" "}
                            </span>

                            <span className="noti-content">
                              {" "}
                              {item?.message} ({item?.createdAt})
                            </span>
                          </li>
                        </>
                      );
                    })
                  ) : (
                    <li>
                      <span
                        style={{
                          fontWeight: 700,
                          marginBottom: "10px",
                          display: "block",
                        }}
                        className="noti-ttile"
                      >
                        No Notifications{" "}
                      </span>

                      <span className="noti-content"></span>
                    </li>
                  )}
                </ul>
              </div>
            )}
          </div>

          {!isLoggedIn && (
            <div className="login_signup">
              <NavLink
                className="login_link"
                to={`/login?ref=${window.location.href}`}
              >
                <p className="reg_btn">SignUp</p>
              </NavLink>
            </div>
          )}
          {isLoggedIn !== null && (
            <>
              <div
                aria-describedby={id}
                onClick={handleClick}
                className="after-login-name"
                style={{
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                }}
              >
                <AccountCircleIcon
                  className="after-login-user-icon"
                  aria-describedby={id}
                  variant="contained"
                  onClick={handleClick}
                  sx={{ fontSize: 30, cursor: "pointer" }}
                />{" "}
                {/* <p style={{ fontWeight: "600" }} className="name-in-navbar">
                  {" "}
                  {name ? name?.split(" ")[0] : "Me"}
                </p> */}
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
              {isLoggedIn !== null && (
                <>
                  <Typography
                    sx={{ p: 2, fontWeight: "500" }}
                    className="name-dropdown"
                  >
                    {name ? name.split(" ")[0] : "Me"}
                  </Typography>
                  <Typography
                    sx={{
                      padding: "10px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      if (from == "after-login") {
                        navigate("/learning/my-profile");
                      } else {
                        navigate("/my-profile");
                      }
                    }}
                  >
                    My Profile
                  </Typography>
                  <Typography
                    sx={{
                      padding: "8px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      if (from == "after-login") {
                        navigate("/learning/my-courses/1");
                      } else {
                        navigate("/my-courses");
                      }
                    }}
                  >
                    My Courses
                  </Typography>
                  <div className="login_signup" onClick={handleLogout}>
                    <p style={{ color: "#fff" }}>Logout</p>
                  </div>
                </>
              )}
            </Popover>
          </div>
        </div>
        {isOpen && (
          <div className="search_popp">
            <Search_Popup searchResult={searchResult} />
          </div>
        )}
      </nav>
    </>
  );
};

export default NavBar;

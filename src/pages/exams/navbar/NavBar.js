import React, { useContext, useEffect, useState } from "react";
import "./NavBar.css";
import hamburgerMenu from "../../../assets/hamburger.png";
import logo from "../../../assets/logo.png";
import { NavLink, useNavigate } from "react-router-dom";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import Popover from "@mui/material/Popover";
import Typography from "@mui/material/Typography";
import SearchIcon from "@mui/icons-material/Search";
import { CoursesData } from "../../../context/courses/Courses";
import { MdOutlineArrowDropDown } from "react-icons/md";
import Dropdown_Job_Menu from "../../../components/Dropdown_Job_Menu/Dropdown_Job_Menu";

const NavBar = () => {
  const { getAllCategory, getBlogs, categoryBlogs } = useContext(CoursesData);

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
    // { title: "Courses", path: "/courses", icon: null },
    {
      title: "Test Series",
      path: "https://exams.sdcampus.com?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp",
      icon: null,
    },
    // {
    //   title: "Exams",
    //   hasDropdown: true,
    // },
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
  const navigate = useNavigate();

  return (
    <>
      <nav className="navbar">
        <div className="left_section">
          <div className="hamburger" onClick={() => setOpenMenu(!menuOpen)}>
            <img src={hamburgerMenu} alt="hamburgermenu" />
          </div>
          <div className="logo">
            <NavLink className="title" to="/">
              <img src={logo} alt="logo"></img>
            </NavLink>
          </div>
        </div>

        <div className="right_section">
          {/* <div className="exams_search">
            <SearchIcon />
          </div> */}

          <div className="menu_section">
            <ul className={menuOpen ? "open" : ""}>
              {menuOptions.map((item, index) => (
                <>
                  <li
                    key={index}
                    style={{ display: "flex", alignItems: "center" }}
                  >
                    <NavLink className="title" to={item.path}>
                      {item.title}
                    </NavLink>

                    {/* {item.hasDropdown && (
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
                  )} */}
                  </li>
                </>
              ))}

              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginLeft: "10px",
                  cursor: "pointer",
                  color: "var(--secondaryColor)",
                  fontWeight: "600",
                }}
                className="hover_menu li_exams"
                onClick={handleExamClick}
                onMouseEnter={handleHover}
              >
                Jobs <MdOutlineArrowDropDown />
              </li>

              <li className="nested_menu">
                <Dropdown_Job_Menu />
              </li>

              {isMenuOpen && (
                <div className="dropdown_menus" onMouseLeave={handleLeave}>
                  {categoryBlogs?.map((item, index) => {
                    return (
                      <div className="menu-items">
                        <p>{item.title}</p>
                        {item.data.map((item2, index2) => {
                          return (
                            <div
                              key={index2}
                              onClick={() =>
                                navigate(`/jobs/${item2?.slug}`, {
                                  state: {
                                    id: item2?.id,
                                  },
                                })
                              }
                            >
                              {item2.title}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                  {/* <div className="menu-items">
                  <p>Govt. Exams</p>
                  <div>Option 1</div>
                  <div>Option 2</div>
                  <div>Option 3</div>
                  <div>Option 4</div>
                  <div>Option 5</div>
                  <div>Option 6</div>
                </div>
                <div className="menu-items">
                  <p>Entrance Exam</p>
                  <div>Option 7</div>
                  <div>Option 8</div>
                </div>
                <div className="menu-items">
                  <p>School</p>
                  <div>Option 9</div>
                  <div>Option 10</div>
                  <div>Option 11</div>
                  <div>Option 12</div>
                </div>
                <div className="menu-items">
                  <p>Other Exam</p>
                  <div>Option 13</div>
                  <div>Option 14</div>
                  <div>Option 15</div>
                  <div>Option 16</div>
                  <div>Option 17</div>
                </div> */}
                </div>
              )}
            </ul>
          </div>

          {!isLoggedIn && (
            <div className="login_signup">
              <NavLink className="login_link" to="/login">
                <p>Login | Signup</p>
              </NavLink>
            </div>
          )}

          {isLoggedIn && (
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
              <Typography sx={{ p: 2, fontWeight: "500" }}>
                {name ? name?.split(" ")[0] : "Me"}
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

export default NavBar;

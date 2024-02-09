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
<<<<<<< HEAD
import toast from "react-hot-toast";
import Search_Popup from "../Search/Search_Popup";
=======
import Wrapper from "../Wrapper/Wrapper";
>>>>>>> 0ce9726bd4f51dfda88ba244ec6d354867ad7076

const Navbar = () => {
  const {
    getAllCategory,
    category,
    selectedCategory,
    setSelectedCategory,
    categoryBlogs,
    getBlogs,
    getSearch,
    searchResult
  } = useContext(CoursesData);

  useEffect(() => {
    getAllCategory();
    // getBlogs();
  }, []);

  console.log('SearchText', searchResult)

  const [menuOpen, setOpenMenu] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const [searchText, setSearchText] = useState('')

  const handleExamClick = () => {
    setMenuOpen(!isMenuOpen);
  };

  const handleHover = () => {
    setMenuOpen(true);
  };
  const handleLeave = () => {
    setMenuOpen(false);
  };
  console.log('SearchText', searchText)
  const handleSearchClick = () => {
    if (searchText == '') {
      setIsExpanded(!isExpanded);

    } else {
      getSearch(searchText)
    }

  };

  const handleSearch = (e) => {
    const { value } = e.target;
    setSearchText(value)
    if (searchResult !== '') {
      getSearch(value)
    }


  }
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      if (searchResult == '') {
        toast('Enter Something')
      } else {


        getSearch(searchText)
      }
    }
  }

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
    {
      title: "Exams",
      path: "/exams",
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
  // console.log('Search Result', searchResult)
  return (
    <>

      <nav className="navbar">
<<<<<<< HEAD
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
              <input type="text" placeholder="Search..." onChange={handleSearch} onClick={() => setIsOpen(!isOpen)} />
            </div>
            <div className={`search-icon ${isExpanded ? "expanded-icon" : ""}`}
              onClick={handleSearchClick}
              onKeyDown={handleKeyPress}
            >
              <SearchIcon />
            </div>
          </div>

          <div className="menu_section">
            <ul className={menuOpen ? "open" : ""}>
              {menuOptions.map((item, index) => (
                <React.Fragment key={index}>
                  {item.title === "Store" && "Search" ? (
                    <>
                      <li className="mobile_li">
                        <div className="store_icon">{item?.icon ? item.icon : null}</div>
                        <NavLink className="title" to={item.path}>
                          {item.title}
                        </NavLink>
                      </li>
                      <li>
                        <div className="mobile_search">
                          <input type="text" placeholder="Search here..." />
                        </div>
                      </li>
                    </>
                  ) : (
                    <li key={index}>
                      <div>{item?.icon ? item.icon : null}</div>
                      <NavLink className="title" to={item.path} target="_blank">
                        {item.title}
                      </NavLink>
                    </li>
                  )}
                </React.Fragment>
              ))}
            </ul>
          </div>
          <NavLink
            to={
              token
                ? `https://store.sdcampus.com/?token=${token}&utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp`
                : `https://store.sdcampus.com/?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp`
            }
            target="_blank"
          >
            <div className="nav_store">
              <MdOutlineShoppingCartCheckout className="store_icon" />
              <span> Store</span>
=======
        <Wrapper>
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
              {/* <div className={`search-box ${isExpanded ? "expanded" : ""}`}> */}
              {/* <div className="search-box">
                <input type="text" placeholder="Search..." />
              </div> */}
              {/* <div className="search-icon" onClick={handleSearchClick}>
                <SearchIcon />
              </div> */}
            </div>
            <div className="menu_section">
              <ul className={menuOpen ? "open" : ""}>
                {menuOptions.map((item, index) => (
                  <React.Fragment key={index}>
                    {item.title === "Store" && "Search" ? (
                      <>
                        <li className="mobile_li">
                          <div className="store_icon">
                            {item?.icon ? item.icon : null}
                          </div>
                          <NavLink className="title" to={item.path}>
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
                        <NavLink
                          className="title"
                          to={item.path}
                          target="_blank"
                        >
                          {item.title}
                        </NavLink>
                      </li>
                    )}
                  </React.Fragment>
                ))}
              </ul>
>>>>>>> 0ce9726bd4f51dfda88ba244ec6d354867ad7076
            </div>
            <NavLink
              to={
                token
                  ? `https://store.sdcampus.com/?token=${token}&utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp`
                  : `https://store.sdcampus.com/?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp`
              }
              target="_blank"
            >
              <div className="nav_store">
                <MdOutlineShoppingCartCheckout className="store_icon" />
                <span> Store</span>
              </div>
            </NavLink>

            {!isLoggedIn && (
              <div className="login_signup">
                <NavLink
                  className="login_link"
                  to={`/login?ref=${window.location.href}`}
                >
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
                  <p style={{ fontWeight: "600" }}>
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
                {isLoggedIn !== null && (
                  <>
                    {/* <Typography sx={{ p: 2, fontWeight: "500" }}>
                    {name ? name.split(" ")[0] : "Me"}
                  </Typography> */}
                    <Typography
                      sx={{
                        padding: "10px",
                        fontWeight: "500",
                        cursor: "pointer",
                      }}
                      onClick={() => navigate("/my-profile")}
                    >
                      My Profile
                    </Typography>
                    <Typography
                      sx={{
                        padding: "8px",
                        fontWeight: "500",
                        cursor: "pointer",
                      }}
                      onClick={() => navigate("/my-courses")}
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
<<<<<<< HEAD
        </div>
        {(searchResult?.data ? searchText == '' ? false : true : searchResult.length !== 0) && (
          <div className="search_pop">
            <Search_Popup searchResult={searchResult} />
          </div>
        )}
=======
        </Wrapper>
>>>>>>> 0ce9726bd4f51dfda88ba244ec6d354867ad7076
      </nav>
    </>
  );
};

export default Navbar;

import React, { useContext, useEffect, useState } from "react";
import { styled, useTheme, alpha } from "@mui/material/styles";
import "./Drawer.css";
import Box from "@mui/material/Box";
import MuiDrawer from "@mui/material/Drawer";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import CssBaseline from "@mui/material/CssBaseline";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";
import banner from "../../assets/after-login-banner.png";
import AfterLoginTabs from "../../pages/after_login/LoginTabs";
import Wrapper from "../Wrapper/Wrapper";
import TopEducators from "../../pages/home/topEducators/TopEducators";
import InputBase from "@mui/material/InputBase";
import Badge from "@mui/material/Badge";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircle from "@mui/icons-material/AccountCircle";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MoreIcon from "@mui/icons-material/MoreVert";
import logo from "../../assets/logo.png";
import { useNavigate, NavLink } from "react-router-dom";
import { CoursesData } from "../../context/courses/Courses";
import DropdownOption from "../Dropdown_option/DropdownOption";
import { MdOutlineShoppingCartCheckout } from "react-icons/md";

const drawerWidth = 240;

// const Search = styled("div")(({ theme }) => ({
//   position: "relative",
//   borderRadius: theme.shape.borderRadius,
//   backgroundColor: alpha(theme.palette.common.white, 0.15),
//   "&:hover": {
//     backgroundColor: alpha(theme.palette.common.white, 0.25),
//   },
//   marginRight: theme.spacing(2),
//   marginLeft: 0,
//   width: "100%",
//   [theme.breakpoints.up("sm")]: {
//     marginLeft: theme.spacing(3),
//     width: "auto",
//   },
// }));

// const SearchIconWrapper = styled("div")(({ theme }) => ({
//   padding: theme.spacing(0, 2),
//   height: "100%",
//   position: "absolute",
//   pointerEvents: "none",
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "center",
// }));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("md")]: {
      width: "20ch",
    },
  },
}));

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(["width", "margin"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  ...(open && {
    ...openedMixin(theme),
    "& .MuiDrawer-paper": openedMixin(theme),
  }),
  ...(!open && {
    ...closedMixin(theme),
    "& .MuiDrawer-paper": closedMixin(theme),
  }),
}));

const MyDrawer = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = React.useState(null);
  const [menuOpen, setOpenMenu] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [isClicked, setIsClicked] = useState(false);

  const token = localStorage.getItem("token");
  // console.log('token', token)
  const details = JSON.parse(localStorage.getItem("details"));
  const name = details?.name;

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

  const isMenuOpen = Boolean(anchorEl);
  const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);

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
      // console.log('key pressed')
      if (searchResult == "") {
        toast("Enter Something");
      } else {
        navigate(`/search/${searchText}`);

        getSearch(searchText);
      }
    }
  };

  const {
    getAllCategory,
    category,
    selectedCategory,
    setSelectedCategory,
    getSearch,
    searchResult,
  } = useContext(CoursesData);

  useEffect(() => {
    getAllCategory();
    // getBlogs();
  }, []);

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMoreAnchorEl(null);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    handleMobileMenuClose();
  };

  const handleMobileMenuOpen = (event) => {
    setMobileMoreAnchorEl(event.currentTarget);
  };

  const menuId = "primary-search-account-menu";
  const renderMenu = (
    <Menu
      anchorEl={anchorEl}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      id={menuId}
      keepMounted
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      open={isMenuOpen}
      onClose={handleMenuClose}
    >
      <MenuItem onClick={() => navigate("/my-profile")}>My Profile</MenuItem>
      <MenuItem onClick={() => navigate("/my-courses")}>My Courses</MenuItem>
      <MenuItem onClick={handleMenuClose}>Logout</MenuItem>
    </Menu>
  );

  const mobileMenuId = "primary-search-account-menu-mobile";
  const renderMobileMenu = (
    <Menu
      anchorEl={mobileMoreAnchorEl}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      id={mobileMenuId}
      keepMounted
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      open={isMobileMenuOpen}
      onClose={handleMobileMenuClose}
    >
      <MenuItem>
        <IconButton
          size="large"
          aria-label="show 17 new notifications"
          color="inherit"
        >
          <Badge color="error">
            <NotificationsIcon />
          </Badge>
        </IconButton>
        <p>Notifications</p>
      </MenuItem>
      <MenuItem onClick={handleProfileMenuOpen}>
        <IconButton
          size="large"
          aria-label="account of current user"
          aria-controls="primary-search-account-menu"
          aria-haspopup="true"
          color="inherit"
        >
          <AccountCircle />
        </IconButton>
        <p>Profile</p>
      </MenuItem>
    </Menu>
  );

  const theme = useTheme();
  const [open, setOpen] = React.useState(false);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar open={open}>
        <Toolbar>
          <IconButton
            color="secondary"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={{
              marginRight: 5,
              ...(open && { display: "none" }),
            }}
          >
            <MenuIcon />
          </IconButton>

          <img
            src={logo}
            alt="logo"
            height="45px"
            width="45px"
            style={{ marginRight: "1rem" }}
          />

          <div style={{ marginRight: "1rem" }}>
            {" "}
            <DropdownOption
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              category={category}
            />
          </div>

          {/* <Search color="secondary">
            <SearchIconWrapper color="secondary">
              <SearchIcon color="secondary" />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search…"
              inputProps={{ "aria-label": "search" }}
              color="secondary"
            />
          </Search> */}

          <div className="search_container" style={{ width: "230px" }}>
            <div className="search-box" style={{ width: "300px" }}>
              <input
                type="text"
                placeholder="Search..."
                onChange={handleSearch}
                onClick={() => setIsOpen(!isOpen)}
                onKeyDown={handleKeyPress}
              />
            </div>
          </div>
          <Box sx={{ flexGrow: 1 }} />
          <Box sx={{ display: { xs: "none", md: "flex" } }}>
            {/* <div className="menu_section">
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
                        <li>
                          <div className="mobile_search">
                            <input type="text" placeholder="Search here..." />
                          </div>
                        </li>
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
            </div> */}
            <IconButton
              size="large"
              aria-label="show 17 new notifications"
              color="inherit"
            >
              <Badge color="error">
                <NotificationsIcon color="secondary" />
              </Badge>
            </IconButton>
            <IconButton
              color="secondary"
              size="large"
              edge="end"
              aria-label="account of current user"
              aria-controls={menuId}
              aria-haspopup="true"
              onClick={handleProfileMenuOpen}
            >
              <AccountCircle color="secondary" style={{ marginRight: "5px" }} />
              <p style={{ fontWeight: "500", fontSize: "15px", color: "#000" }}>
                {" "}
                {name ? name?.split(" ")[0] : "Me"}
              </p>
            </IconButton>
          </Box>
          <Box sx={{ display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              aria-label="show more"
              aria-controls={mobileMenuId}
              aria-haspopup="true"
              onClick={handleMobileMenuOpen}
              color="inherit"
            >
              <MoreIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* <NavBar open={open} handleDrawerOpen={handleDrawerOpen} /> */}
      <Drawer variant="permanent" open={open}>
        <DrawerHeader>
          <IconButton onClick={handleDrawerClose}>
            {theme.direction === "rtl" ? (
              <ChevronRightIcon />
            ) : (
              <ChevronLeftIcon />
            )}
          </IconButton>
        </DrawerHeader>
        <Divider />
        <List>
          {[
            "Adhayayan",
            "My Courses",
            "Test Set",
            "Exams",
            "Store",
            "Library",
          ].map((text, index) => (
            <ListItem key={text} disablePadding sx={{ display: "block" }}>
              <ListItemButton
                sx={{
                  minHeight: 48,
                  justifyContent: open ? "initial" : "center",
                  px: 2.5,
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: open ? 3 : "auto",
                    justifyContent: "center",
                  }}
                >
                  {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                </ListItemIcon>
                <ListItemText primary={text} sx={{ opacity: open ? 1 : 0 }} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Divider />
        <List>
          {[
            "Shishak",
            "SD Centers",
            "Refer Earn",
            "Wallet",
            "Feeds",
            "Contact US",
            "About US",
            "Privacy Policy",
          ].map((text, index) => (
            <ListItem key={text} disablePadding sx={{ display: "block" }}>
              <ListItemButton
                sx={{
                  minHeight: 48,
                  justifyContent: open ? "initial" : "center",
                  px: 2.5,
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: open ? 3 : "auto",
                    justifyContent: "center",
                  }}
                >
                  {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                </ListItemIcon>
                <ListItemText primary={text} sx={{ opacity: open ? 1 : 0 }} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <DrawerHeader />
        <div className="after_login_banner">
          <img src={banner} alt="imgBanner" />
        </div>

        <div className="after_login_lower_container">
          {" "}
          <h1>Popular Courses</h1>
          <AfterLoginTabs />
        </div>

        <section className="top_educators">
          <Wrapper>
            <TopEducators />
          </Wrapper>
        </section>
      </Box>
      {renderMobileMenu}
      {renderMenu}
    </Box>
  );
};

export default MyDrawer;

import React, { useContext, useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Sidebar.css";
import { MdOutlineShoppingCartCheckout } from "react-icons/md";
import { GoHome } from "react-icons/go";
import { GoLinkExternal } from "react-icons/go";
import { MdOutlineAutoStories } from "react-icons/md";
import { PiBookBookmark } from "react-icons/pi";
import { MdRule } from "react-icons/md";
import { GiBookshelf } from "react-icons/gi";
import { RiFileUserLine } from "react-icons/ri";
import { MdOutlineVilla } from "react-icons/md";
import { MdOutlinePayments } from "react-icons/md";
import { MdOutlineAccountBalanceWallet } from "react-icons/md";
import { IoReceiptOutline } from "react-icons/io5";
import { MdOutlinePhone } from "react-icons/md";
import { MdOutlineErrorOutline } from "react-icons/md";
import { MdOutlinePolicy } from "react-icons/md";
import { Link, useNavigate, useParams } from "react-router-dom";
import { CoursesData } from "../../context/courses/Courses";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import Tooltip from "@mui/material/Tooltip";
import { LuArrowRightFromLine } from "react-icons/lu";
import { LuArrowLeftFromLine } from "react-icons/lu";
import { TbArrowLeftBar } from "react-icons/tb";
import { PiNotebookDuotone } from "react-icons/pi";
import { pushToDataLayer } from "../../gtm/gtm";

const SideBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const { setSidebarExpanded, isSidebarExpanded } = useContext(CoursesData);
  const { index } = useParams();
  const toggleSidebar = () => {
    // setIsOpen(!isOpen);
    setSidebarExpanded(!isSidebarExpanded);
  };

  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth <= 500);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 500);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const navigate = useNavigate();
  const setPage = (page) => {



    pushToDataLayer({
      ecommerce: null, // Clear the previous ecommerce object.
    });
    pushToDataLayer({
      event: "view_page",
      isLoggedIn: localStorage?.getItem('isLoggedIn'),
      page: page,
      // current_stream_id: item?.id,

      ecommerce: {


      },
    });


  }
  return (
    <>
      {!isSmallScreen && (
        <div
          className={`sidebar3 ${isSidebarExpanded
            ? "open open-responsive visible"
            : "not-open-responsive"
            }`}
        >
          <div className="sidebar-wrapper">
            {isSidebarExpanded && (
              <>
                <div className="sidebar-container">
                  {" "}
                  <ul>
                    <li
                      // style={{ color: index == 0 ? '#b042f5' : '#000' }}
                      onClick={() => {
                        setPage('Home')
                        navigate("/learning/home/0");
                      }}
                    >
                      <Link style={{ color: index == 0 ? "#b042f5" : "#000" }}>
                        {" "}
                        <GoHome className="drawer_icon" />{" "}
                        <Tooltip title="Home" placement="right-end">
                          Home
                        </Tooltip>
                      </Link>
                    </li>
                    <li
                      onClick={() => {
                        setPage('My Courses')
                        navigate("/learning/my-courses/1");
                      }}
                    >
                      <Link style={{ color: index == 1 ? "#b042f5" : "#000" }}>
                        {" "}
                        <MdOutlineAutoStories className="drawer_icon" />{" "}
                        <Tooltip title="My Courses" placement="right-end">
                          My Courses
                        </Tooltip>
                      </Link>
                    </li>

                    {/* <li
                      onClick={() => {
                        navigate("/learning/e-book/3");
                      }}
                    >
                      <Link style={{ color: index == 3 ? "#b042f5" : "#000" }}>
                        {" "}
                        <PiNotebookDuotone className="drawer_icon" />{" "}
                        <Tooltip title="E-Book" placement="right-end">
                          E-Book
                        </Tooltip>
                      </Link>
                    </li> */}

                    <li
                      onClick={() => {
                        setPage('Test Series')
                        window.open(
                          "https://exams.sdcampus.com?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp"
                        );
                      }}
                    >
                      <Link>
                        {" "}
                        <PiBookBookmark className="drawer_icon" />
                        <Tooltip title="Test Series" placement="right-end">
                          Test Series <GoLinkExternal />
                        </Tooltip>
                      </Link>
                    </li>
                    <li
                      onClick={() => {
                        setPage('Exams')
                        window.open(
                          "https://blog.sdcampus.com/?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp"
                        );
                      }}
                    >
                      <Link>
                        {" "}
                        <MdRule className="drawer_icon" />
                        <Tooltip title="Exams" placement="right-end">
                          Exams <GoLinkExternal />
                        </Tooltip>
                      </Link>
                    </li>
                    <li
                      onClick={() => {
                        setPage('Store')
                        window.open("https://store.sdcampus.com/");
                      }}
                    >
                      <Link>
                        {" "}
                        <MdOutlineShoppingCartCheckout className="drawer_icon" />
                        <Tooltip title="Store" placement="right-end">
                          Store <GoLinkExternal />
                        </Tooltip>
                      </Link>
                    </li>
                    {/* <li
            onClick={() => {
              navigate("/learning/library/5");
            }}
          >
            <Link style={{ color: index == 5 ? "#b042f5" : "#000" }} >
              {" "}
              <RiFileUserLine className="drawer_icon" />
              <Tooltip title="Library" placement="right-end">Library</Tooltip>
            </Link>
          </li> */}
                    {/* <li
            onClick={() => {
              navigate("/learning/shikshak/6");
            }}
          >
            <Link style={{ color: index == 6 ? "#b042f5" : "#000" }}>
              {" "}
              <MdOutlineVilla className="drawer_icon" />
              <Tooltip title="Shishak" placement="right-end">Shishak</Tooltip>
            </Link>
          </li> */}
                    <li
                      onClick={() => {
                        setPage('Refer and Earn')
                        navigate("/learning/refer/7");
                      }}
                    >
                      <Link style={{ color: index == 7 ? "#b042f5" : "#000" }}>
                        {" "}
                        <MdOutlinePayments className="drawer_icon" />
                        <Tooltip title="Refer Earn" placement="right-end">
                          Refer Earn
                        </Tooltip>
                      </Link>
                    </li>
                    <li
                      onClick={() => {
                        setPage('Wallet')
                        navigate("/learning/wallet/8");
                      }}
                    >
                      <Link style={{ color: index == 8 ? "#b042f5" : "#000" }}>
                        {" "}
                        <MdOutlineAccountBalanceWallet className="drawer_icon" />
                        <Tooltip title="Wallet" placement="right-end">
                          Wallet
                        </Tooltip>
                      </Link>
                    </li>
                    <li
                      onClick={() => {
                        setPage('Feed')
                        navigate("/learning/feed/9");
                      }}
                    >
                      <Link style={{ color: index == 9 ? "#b042f5" : "#000" }}>
                        <IoReceiptOutline className="drawer_icon" />
                        <Tooltip title="Feeds" placement="right-end">
                          Feeds
                        </Tooltip>
                      </Link>
                    </li>
                    <li
                      onClick={() => {
                        setPage('Contact Us')
                        navigate("/learning/contact-us/10");
                      }}
                    >
                      <Link style={{ color: index == 10 ? "#b042f5" : "#000" }}>
                        {" "}
                        <MdOutlinePhone className="drawer_icon" />
                        <Tooltip title="Contact us" placement="right-end">
                          Contact US
                        </Tooltip>
                      </Link>
                    </li>
                    <li
                      onClick={() => {
                        setPage('About Us')
                        navigate("/learning/about-us/11");
                      }}
                    >
                      <Link style={{ color: index == 11 ? "#b042f5" : "#000" }}>
                        {" "}
                        <MdOutlineErrorOutline className="drawer_icon" />
                        <Tooltip title="About us" placement="right-end">
                          About US
                        </Tooltip>
                      </Link>
                    </li>

                    {/* <li><LuArrowLeftFromLine className="left-icon" /></li> */}
                  </ul>{" "}
                  <li className="shrink-arrow">
                    <LuArrowLeftFromLine
                      onClick={() => toggleSidebar()}
                      className="left-icon"
                    />
                  </li>
                </div>
              </>
            )}
            {!isSidebarExpanded && (
              <>
                <div className="sidebar-container">
                  {" "}
                  <ul className="sidebar-icons">
                    <li
                      onClick={() => {
                        setPage('Home')
                        navigate("/learning/home/0");
                      }}
                    >
                      <Tooltip title="Home" placement="right-end">
                        {" "}
                        <Link
                          style={{ color: index == 0 ? "#b042f5" : "#000" }}
                        >
                          {" "}
                          <GoHome className="drawer_icon" />
                        </Link>
                      </Tooltip>
                    </li>
                    <li
                      onClick={() => {
                        setPage('My Courses')
                        navigate("/learning/my-courses/1");
                      }}
                    >
                      <Tooltip title="My Courses" placement="right-end">
                        <Link
                          style={{ color: index == 1 ? "#b042f5" : "#000" }}
                        >
                          {" "}
                          <MdOutlineAutoStories className="drawer_icon" />
                        </Link>
                      </Tooltip>
                    </li>
                    {/* <li
                      onClick={() => {
                        navigate("/learning/e-book/3");
                      }}
                    >
                      <Tooltip title="E-Book" placement="right-end">
                        <Link
                          style={{ color: index == 3 ? "#b042f5" : "#000" }}
                        >
                          {" "}
                          <PiNotebookDuotone className="drawer_icon" />
                        </Link>
                      </Tooltip>
                    </li> */}

                    <li
                      onClick={() => {
                        setPage('Test Series')
                        window.open(
                          "https://exams.sdcampus.com?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp"
                        );
                      }}
                    >
                      <Tooltip title="Test Series" placement="right-end">
                        {" "}
                        <Link
                          style={{ color: index == 4 ? "#b042f5" : "#000" }}
                        >
                          {" "}
                          <PiBookBookmark className="drawer_icon" />
                        </Link>
                      </Tooltip>
                    </li>
                    <li
                      onClick={() => {
                        setPage('Exams')
                        window.open(
                          "https://blog.sdcampus.com/?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp"
                        );
                      }}
                    >
                      <Tooltip title="Exams" placement="right-end">
                        {" "}
                        <Link
                          style={{ color: index == 5 ? "#b042f5" : "#000" }}
                        >
                          {" "}
                          <MdRule className="drawer_icon" />
                        </Link>
                      </Tooltip>
                    </li>
                    <li
                      onClick={() => {
                        setPage('Store')
                        window.open("https://store.sdcampus.com/");
                      }}
                    >
                      <Tooltip title="Store" placement="right-end">
                        {" "}
                        <Link>
                          <MdOutlineShoppingCartCheckout className="drawer_icon" />
                        </Link>
                      </Tooltip>
                    </li>
                    {/* <li
            onClick={() => {
              navigate("/learning/library/5");
            }}
          >
            <Tooltip title="Library" placement="right-end">
              {" "}
              <Link style={{ color: index == 5 ? "#b042f5" : "#000" }}>
                <RiFileUserLine className="drawer_icon" />
              </Link>
            </Tooltip>
          </li>
          <li
            onClick={() => {
              navigate("/learning/shikshak/6");
            }}
          >
            <Tooltip title="Shishak" placement="right-end">
              {" "}
              <Link style={{ color: index == 6 ? "#b042f5" : "#000" }}>
                {" "}
                <MdOutlineVilla className="drawer_icon" />
              </Link>
            </Tooltip>
          </li> */}
                    <li
                      onClick={() => {
                        setPage('Refer And Earn')
                        navigate("/learning/refer/7");
                      }}
                    >
                      <Tooltip title="Refer & Earn" placement="right-end">
                        {" "}
                        <Link
                          style={{ color: index == 7 ? "#b042f5" : "#000" }}
                        >
                          {" "}
                          <MdOutlinePayments className="drawer_icon" />
                        </Link>
                      </Tooltip>
                    </li>
                    <li
                      onClick={() => {
                        setPage('Wallet')
                        navigate("/learning/wallet/8");
                      }}
                    >
                      <Tooltip title="Wallet" placement="right-end">
                        {" "}
                        <Link
                          style={{ color: index == 8 ? "#b042f5" : "#000" }}
                        >
                          {" "}
                          <MdOutlineAccountBalanceWallet className="drawer_icon" />
                        </Link>
                      </Tooltip>
                    </li>
                    <li
                      onClick={() => {
                        setPage('Feed')
                        navigate("/learning/feed/9");
                      }}
                    >
                      <Tooltip title="Feeds" placement="right-end">
                        <Link
                          style={{ color: index == 9 ? "#b042f5" : "#000" }}
                        >
                          <IoReceiptOutline className="drawer_icon" />
                        </Link>
                      </Tooltip>
                    </li>
                    <li
                      onClick={() => {
                        setPage('Contact Us')
                        navigate("/learning/contact-us/10");
                      }}
                    >
                      <Tooltip title="Contact us" placement="right-end">
                        {" "}
                        <Link
                          style={{ color: index == 10 ? "#b042f5" : "#000" }}
                        >
                          {" "}
                          <MdOutlinePhone className="drawer_icon" />
                        </Link>
                      </Tooltip>
                    </li>
                    <li
                      onClick={() => {
                        setPage('About Us')
                        navigate("/learning/about-us/11");
                      }}
                    >
                      <Tooltip title="About us" placement="right-end">
                        <Link
                          style={{ color: index == 11 ? "#b042f5" : "#000" }}
                        >
                          {" "}
                          <MdOutlineErrorOutline className="drawer_icon" />
                        </Link>
                      </Tooltip>
                    </li>
                  </ul>
                  <li className="expand-arrow">
                    <LuArrowRightFromLine
                      onClick={() => toggleSidebar()}
                      className="right-icon"
                    />
                  </li>
                </div>{" "}
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default SideBar;

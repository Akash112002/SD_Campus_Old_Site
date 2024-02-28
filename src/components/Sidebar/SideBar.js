// import { ChevronFirst, ChevronLast, MoreVertical } from "lucide-react";
import "./Sidebar.css";
// import logo from "../../assets/logo_store.png";
// import { createContext, useContext, useState } from "react";

// const SidebarContext = createContext();

// export default function SideBar({ children }) {
//   const [expanded, setExpanded] = useState(false);
//   return (
//     <>
//       <aside className="h-full fixed aside_bar bg-white z-500">
//         <nav className="h-full flex flex-col bg-white border-r shadow-sm aside_nav">
//           <div className="p-4 pb-2 flex justify-between items-center">
//             <img
//               src={logo}
//               className={`overflow-hidden transition-all ${
//                 expanded ? "w-32" : "w-0"
//               }`}
//             />
//             <button
//               onClick={() => setExpanded((curr) => !curr)}
//               className="p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100"
//             >
//               {expanded ? <ChevronFirst /> : <ChevronLast />}
//             </button>
//           </div>

//           <SidebarContext.Provider value={{ expanded }}>
//             <ul className="flex-1 px-3">{children}</ul>
//           </SidebarContext.Provider>
//         </nav>
//       </aside>
//     </>
//   );
// }

// export function SidebarItem({ icon, text, active, alert }) {
//   const { expanded } = useContext(SidebarContext);
//   return (
//     <li
//       className={`relative flex items-center py-2 px-3 my-1 font-medium rounded-md cursor-pointer transition-colors group ${
//         active
//           ? "bg-gradient-to-tr from-indigo-200 to-indigo-100 text-indigo-800"
//           : "hover:bg-indigo-50 text-gray-600 w-full"
//       }`}
//     >
//       {icon}
//       <span
//         className={`overflow-hidden transition-all ${
//           expanded ? "w-52 ml-3" : "w-0"
//         }`}
//       >
//         {text}
//       </span>
//       {alert && (
//         <div
//           className={`absolute right-2 w-2 h-2 rounded bg-indigo-400${
//             expanded ? "" : "top-2"
//           }`}
//         ></div>
//       )}

//       {!expanded && (
//         <div
//           className={`absolute left-full rounded-md px-2 py-1 ml-6 bg-indigo-100 text-indigo-800 text-sm invisible opacity-20 -translate-x-3 transition-all group-hover:visible group-hover:opacity-100 group-hover:translate-x-0`}
//         >
//           {text}
//         </div>
//       )}
//     </li>
//   );
// }

import React, { useState } from "react";
import {
  FaTh,
  FaBars,
  FaUserAlt,
  FaRegChartBar,
  FaCommentAlt,
  FaShoppingBag,
  FaThList,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

import { MdOutlineShoppingCartCheckout } from "react-icons/md";
import { GoHome } from "react-icons/go";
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

import banner from "../../assets/after-login-banner.png";
import AfterLoginTabs from "../../pages/after_login/LoginTabs";
import TopEducators from "../../pages/home/topEducators/TopEducators";
import Wrapper from "../../components/Wrapper/Wrapper";

const SideBar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const toggle = () => setIsOpen(!isOpen);
  const menuItem = [
    {
      path: "/",
      name: "Adhayayan",
      icon: <GoHome />,
    },
    {
      path: "/about",
      name: "My Courses",
      icon: <MdOutlineAutoStories />,
    },
    {
      path: "/analytics",
      name: "Test Series",
      icon: <PiBookBookmark />,
    },
    {
      path: "/comment",
      name: "Exams",
      icon: <MdRule />,
    },
    {
      path: "/product",
      name: "Store",
      icon: <MdOutlineShoppingCartCheckout />,
    },
    {
      path: "/productList",
      name: "Library",
      icon: <GiBookshelf />,
    },
    {
      path: "/product",
      name: "Shishak",
      icon: <RiFileUserLine />,
    },
    {
      path: "/productList",
      name: "SD Centers",
      icon: <MdOutlineVilla />,
    },
    {
      path: "/product",
      name: "Refer Earn",
      icon: <MdOutlinePayments />,
    },
    {
      path: "/productList",
      name: "Wallet",
      icon: <MdOutlineAccountBalanceWallet />,
    },
    {
      path: "/product",
      name: "Feeds",
      icon: <IoReceiptOutline />,
    },
    {
      path: "/productList",
      name: "         Contact US ",
      icon: <MdOutlinePhone />,
    },
    {
      path: "/product",
      name: "About US ",
      icon: <MdOutlineErrorOutline />,
    },
    {
      path: "/productList",
      name: "Privacy Policy",
      icon: <MdOutlinePolicy />,
    },
  ];
  return (
    <div
      className="container"
      //       style={{ position: "fixed", overflow: "scroll" }}
    >
      <div style={{ width: isOpen ? "250px" : "55px" }} className="sidebar">
        <div className="top_section">
          <h1 style={{ display: isOpen ? "block" : "none" }} className="logo">
            SD
          </h1>
          <div style={{ marginLeft: isOpen ? "50px" : "0px" }} className="bars">
            <FaBars onClick={toggle} />
          </div>
        </div>
        {menuItem.map((item, index) => (
          <NavLink
            to={item.path}
            key={index}
            className="link"
            activeclassName="active"
          >
            <div className="icon">{item.icon}</div>
            <div
              style={{ display: isOpen ? "block" : "none" }}
              className="link_text"
            >
              {item.name}
            </div>
          </NavLink>
        ))}
      </div>
      <main>
        {" "}
        <div className="after_login_rightside">
          <div className="after_login_banner">
            <img src={banner} alt="imgBanner" />
          </div>

          <div
            className="after_login_lower_container"
            style={{ padding: "20px" }}
          >
            {" "}
            <h1>Popular Courses</h1>
            <AfterLoginTabs />
          </div>

          <section className="top_educators">
            <Wrapper>
              <TopEducators />
            </Wrapper>
          </section>
        </div>
      </main>
    </div>
  );
};

export default SideBar;

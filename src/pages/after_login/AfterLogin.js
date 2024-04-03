import React, { useEffect } from "react";
import "./AfterLogin.css";
import MyDrawer from "../../components/Drawer/Drawer";
import Sidebar, { SidebarItem } from "../../components/Sidebar/SideBar";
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
import NavBar from "./NavBar/NavBar";
import banner from "../../assets/after-login-banner.png";
import AfterLoginTabs from "./LoginTabs";
import TopEducators from "../home/topEducators/TopEducators";
import Wrapper from "../../components/Wrapper/Wrapper";
import SideBar from "../../components/Sidebar/SideBar";
import { useNavigate } from "react-router-dom";

const AfterLogin = () => {
  const navigate = useNavigate()
  useEffect(() => {

    navigate('/learning/adhayan/0')
  }, [])
  return (
    <>
      <div className="after_login_wrapper">{/* <MyDrawer /> */}</div>
      <NavBar />

      <div>
        {" "}
        <SideBar />
      </div>


    </>
  );
};

export default AfterLogin;

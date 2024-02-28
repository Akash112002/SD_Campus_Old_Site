import React from "react";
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

const AfterLogin = () => {
  return (
    <>
      <div className="after_login_wrapper">
        <MyDrawer />
      </div>
      {/* <NavBar /> */}
      {/* <div className="flex">
        <Sidebar>
          <SidebarItem icon={<GoHome size={20} />} text="Adhayayan" active />
          <SidebarItem
            icon={<MdOutlineAutoStories size={20} />}
            text="My Courses"
          />
          <SidebarItem icon={<PiBookBookmark size={20} />} text="Test Series" />
          <SidebarItem icon={<MdRule size={20} />} text="Exams" />
          <SidebarItem
            icon={<MdOutlineShoppingCartCheckout size={20} />}
            text="Store"
          />
          <SidebarItem icon={<GiBookshelf size={20} />} text="Library" />
          <hr className="my-3" />

          <SidebarItem icon={<RiFileUserLine size={20} />} text="Shishak" />
          <SidebarItem icon={<MdOutlineVilla size={20} />} text="SD Centers" />
          <SidebarItem
            icon={<MdOutlinePayments size={20} />}
            text="Refer Earn"
          />
          <SidebarItem
            icon={<MdOutlineAccountBalanceWallet size={20} />}
            text="Wallet"
          />
          <SidebarItem icon={<IoReceiptOutline size={20} />} text="Feeds" />
          <SidebarItem icon={<MdOutlinePhone size={20} />} text="Contact US" />
          <SidebarItem
            icon={<MdOutlineErrorOutline size={20} />}
            text="About US"
          />
          <SidebarItem
            icon={<MdOutlinePolicy size={20} />}
            text="Privacy Policy"
          />
        </Sidebar>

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
      </div> */}
      <div> {/* <SideBar /> */}</div>

      {/* <div className="copyright">
        <p style={{ textAlign: "center", paddingTop: "5px" }}>
          {" "}
          Copyright &copy; {new Date().getFullYear()} SD Empire EdTech Pvt. Ltd.
          All rights reserved.{" "}
        </p>
      </div> */}
    </>
  );
};

export default AfterLogin;

import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";
import { MdOutlineMenuOpen } from "react-icons/md";
import { RiMenu2Fill } from "react-icons/ri";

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
import HomeIcon from "@mui/icons-material/Home";
import LocalLibraryIcon from "@mui/icons-material/LocalLibrary";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import StickyNote2Icon from "@mui/icons-material/StickyNote2";
import LaptopChromebookIcon from "@mui/icons-material/LaptopChromebook";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import LocalGroceryStoreIcon from "@mui/icons-material/LocalGroceryStore";
import LocalAtmIcon from "@mui/icons-material/LocalAtm";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import FeedIcon from "@mui/icons-material/Feed";
import CallIcon from "@mui/icons-material/Call";
import InfoIcon from "@mui/icons-material/Info";
import { useNavigate } from "react-router-dom";

export default function MobileSidebar() {
  const [state, setState] = React.useState({
    top: false,
    left: false,
    bottom: false,
    right: false,
  });

  const upper_menus = [
    { title: "Home", nav: "/learning/home/0" },
    { title: "My Courses", nav: "/learning/my-courses/1" },
    { title: "E-Book", nav: "/learning/e-book/3" },
    {
      title: "Exams",
      nav: "https://exams.sdcampus.com?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp",
    },
    {
      title: "Test Series",
      nav: "https://blog.sdcampus.com/?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp",
    },
    { title: "Store", nav: "https://store.sdcampus.com/" },
    { title: "Refer Earn", nav: "/learning/refer/7" },
    { title: "Wallet", nav: "/learning/wallet/8" },
    { title: "Feeds", nav: "/learning/feed/9" },
    { title: "Contact US", nav: "/learning/contact-us/10" },
    { title: "About US", nav: "/learning/about-us/11" },
  ];

  const lower_menus = [
    "Refer Earn",
    "Wallet",
    "Feeds",
    "Contact US",
    "About US",
  ];

  const toggleDrawer = (anchor, open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  const navigate = useNavigate();

  const list = (anchor) => (
    <Box
      sx={{ width: anchor === "top" || anchor === "bottom" ? "auto" : 250 }}
      role="presentation"
      onClick={toggleDrawer(anchor, false)}
      onKeyDown={toggleDrawer(anchor, false)}
    >
      <List>
        {upper_menus.map((item, index) => (
          <ListItem
            key={index}
            className="mobile-sidebar-nav"
            disablePadding
            onClick={() => {
              if (
                item?.title == "Exams" ||
                item?.title == "Test Series" ||
                item?.title == "Store"
              ) {
                window.open(item?.nav);
              } else {
                navigate(item?.nav);
              }
            }}
          >
            <ListItemButton>
              <ListItemIcon>
                {index === 0 && <HomeIcon />}
                {index === 1 && <AutoStoriesIcon />}
                {index === 2 && <LaptopChromebookIcon />}
                {index === 3 && <PendingActionsIcon />}
                {index === 4 && <StickyNote2Icon />}
                {index === 5 && <LocalGroceryStoreIcon />}
                {index === 6 && <LocalAtmIcon />}
                {index === 7 && <AccountBalanceWalletIcon />}
                {index === 8 && <FeedIcon />}
                {index === 9 && <CallIcon />}
                {index === 10 && <InfoIcon />}
              </ListItemIcon>
              <span
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                {" "}
                <ListItemText primary={item?.title} />
                <ListItemIcon>
                  {(item?.title == "Exams" ||
                    item?.title == "Test Series" ||
                    item?.title == "Store") && <GoLinkExternal />}
                </ListItemIcon>
              </span>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      {/* <Divider /> */}
      {/* <List>
        {lower_menus.map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index === 0 && <LocalAtmIcon />}
                {index === 1 && <AccountBalanceWalletIcon />}
                {index === 2 && <FeedIcon />}
                {index === 3 && <CallIcon />}
                {index === 4 && <InfoIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List> */}
    </Box>
  );

  return (
    <div>
      {["left"].map((anchor) => (
        <React.Fragment key={anchor}>
          <Button onClick={toggleDrawer(anchor, true)}>
            <RiMenu2Fill className="mob-sidebar-icon" />
          </Button>
          <Drawer
            anchor={anchor}
            open={state[anchor]}
            onClose={toggleDrawer(anchor, false)}
          >
            {list(anchor)}
          </Drawer>
        </React.Fragment>
      ))}
    </div>
  );
}

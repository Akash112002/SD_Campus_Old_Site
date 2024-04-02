import React, { useContext, useState } from "react";
import "./Wallet.css";
import referImg from "../../../assets/refercoin.png";
import pointsImg from "../../../assets/earnpoints.png";
import earnMoneyImg from "../../../assets/earnmoney.png";
import { FaCaretRight } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { IoMdInformationCircleOutline } from "react-icons/io";
import SideBar from "../../../components/Sidebar/SideBar";
import NavBar from "../NavBar/NavBar";
import { CoursesData } from "../../../context/courses/Courses";

const Wallet = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains("modal-wrapper")) {
      closeModal();
    }
  };

  const reward = [
    {
      icon: earnMoneyImg,
      via: "SIGNUP",
      date: "15 Nov 2023",
      amount: "+₹50",
    },
    {
      icon: earnMoneyImg,
      via: "SIGNUP",
      date: "15 Nov 2023",
      amount: "+₹50",
    },
    {
      icon: earnMoneyImg,
      via: "SIGNUP",
      date: "15 Nov 2023",
      amount: "+₹50",
    },
    {
      icon: earnMoneyImg,
      via: "SIGNUP",
      date: "15 Nov 2023",
      amount: "+₹50",
    },
  ];
  const { setSidebarExpanded, isSidebarExpanded } = useContext(CoursesData)

  return (
    <><NavBar />
      <div>
        {" "}
        <SideBar />
        <div className="after-login-mid" style={{ marginLeft: isSidebarExpanded ? '270px' : '100px' }}>
          <div className="wallet_wrapper">
            <div className="wallet_container">
              <div className="wallet_balance">
                <div className="wallet_left">
                  {" "}
                  <h1>₹ 0.0</h1>
                  <h2>Wallet balance</h2>
                  <button onClick={toggleModal}>Redeem Now</button>
                  {/* <div className="wallet_descrip">
                <IoMdInformationCircleOutline className="wallet_info_icon"/>
                <p>
                  If your wallet has 300 coins will be redeemable to UPI ID.{" "}
                </p>
              </div> */}
                </div>

                <img src={referImg} alt="referCoin" />
              </div>
              {isOpen && (
                <div className="modal-wrapper" onClick={handleOverlayClick}>
                  <div className="modal-container">
                    <button className="close-button" onClick={toggleModal}>
                      <IoClose />
                    </button>
                    <div className="wallet_modal_inputs">
                      <input placeholder="Entter UPI Id" />
                      <input type="number" placeholder="Enter Amount" />
                      <button>Submit</button>
                    </div>
                  </div>
                </div>
              )}

              <div className="help_friends_wrapper">
                <div className="help_friends">
                  <div className="help_friends_left">
                    {" "}
                    <img src={pointsImg} alt="helpfriends" />
                    <h2>
                      <span style={{ color: "var(--secondaryColor)" }}>
                        Help your Friends & Earn
                      </span>{" "}
                      points to unlock premium Content{" "}
                    </h2>
                  </div>
                  <FaCaretRight className="wallet_icon" />
                </div>
              </div>

              <div className="transaction_wrapper">
                <h2>Transaction History</h2>
                <div className="transction_container">
                  {reward.map((item, index) => (
                    <div className="transaction_history_box" key={index}>
                      <div className="transaction_left">
                        <img src={item.icon} alt="" />
                        <div>
                          <p className="rewardtitle">Reward Added</p>
                          <p className="reward_via">Via {item.via}</p>
                          <p className="reward_date">{item.date}</p>
                        </div>
                      </div>
                      <div className="transaction_right">{item.amount}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Wallet;

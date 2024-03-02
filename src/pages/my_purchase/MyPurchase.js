import React, { useContext, useEffect, useState } from "react";
import "./MyPurchase.css";
import Wrapper from "../../components/Wrapper/Wrapper";
import purchase_img from "../../assets/purchase_img.png";
import { GrDownload } from "react-icons/gr";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { CoursesData } from "../../context/courses/Courses";
import { useNavigate } from "react-router-dom";
import { Category } from "@mui/icons-material";
import { IoMdArrowDropdown } from "react-icons/io";

const MyPurchase = () => {
  const { myPurchaseData, myPurchase } = useContext(CoursesData);

  const emi_data = [
    {
      emi_no: "1ST-EMI",
      due_date: "02 March 2024",
      paid_date: "01 March 2024",
      emi_amount: "₹6000",
    },
    {
      emi_no: "2ND-EMI",
      due_date: "03 March 2024",
      paid_date: "01 March 2024",
      emi_amount: "₹6000",
    },
    {
      emi_no: "3RD-EMI",
      due_date: "04 March 2024",
      paid_date: "01 March 2024",
      emi_amount: "₹6000",
    },
    {
      emi_no: "4TH-EMI",
      due_date: "01 March 2024",

      emi_amount: "₹6000",
    },
    {
      emi_no: "5TH-EMI",
      due_date: "01 March 2024",

      emi_amount: "₹6000",
    },
    {
      emi_no: "6TH-EMI",
      due_date: "01 March 2024",

      emi_amount: "₹6000",
    },
  ];

  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  useEffect(() => {
    if (isLoggedIn) {
      myPurchase();
    } else {
      navigate("/login");
    }
  }, []);

  // useEffect(() => { myPurchase() }, [])

  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <div className="mypurchase_wrapper">
        <Wrapper>
          <p style={{ fontWeight: "500" }}>
            <span style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
              Home
            </span>{" "}
            {">"}{" "}
            <span
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/my-profile")}
            >
              My Profile
            </span>{" "}
            {">"} <span className="primary_color"> My Purchase</span>
          </p>
          <div className="mypurchase_container">
            <div className="successfull_purchase">
              {myPurchaseData?.map((item, index) =>
                item?.paymentStatus == "success" ? (
                  <div className="purchase_box" key={index}>
                    <div className="purchase_box_upper">
                      <p>Order ID: {item?.orderId}</p>
                      <p className="purchase_successfull">
                        {item.paymentStatus}
                      </p>
                    </div>
                    <p style={{ border: "1px solid #efefef" }}></p>
                    <div className="purchase_box_mid">
                      <img
                        width="100px"
                        height="50"
                        src={item?.batchDetails?.banner[0]?.fileLoc}
                        alt=""
                      />
                      <div className="purchase_detail">
                        <p>{item?.batchDetails?.batchName}</p>
                        <p>
                          Payment Amount:{" "}
                          <span style={{ color: "var(--textGray)" }}>
                            {item?.amount == 0 ? "Free" : item?.amount}
                          </span>
                        </p>
                      </div>
                    </div>
                    <p style={{ border: "1px solid #efefef" }}></p>

                    <div className="purchase_box_lower">
                      <button
                        className="purchase_download_btn"
                        onClick={() => alert("Coming Soon...")}
                      >
                        <GrDownload /> Download Invoice
                      </button>
                      <button
                        className="purchase_batch_btn"
                        onClick={() =>
                          navigate(
                            `/my-courses/${item?.batchDetails?.batchSlug}`
                          )
                        }
                      >
                        Let's Study
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="purchase_box" key={index}>
                    {" "}
                    <div className="purchase_box_upper">
                      <p>Order ID: {item.orderId}</p>
                      <p className="purchase_failed">{item.paymentStatus}</p>
                    </div>
                    <p style={{ border: "1px solid #efefef" }}></p>
                    <div className="purchase_box_mid">
                      <img
                        width="100px"
                        height="50"
                        src={item?.batchDetails?.banner[0]?.fileLoc}
                        alt=""
                      />
                      <div className="purchase_detail">
                        <p>{item?.batchDetails?.batchName}</p>
                        <span style={{ color: "var(--textGray)" }}>
                          {item?.amount == 0 ? "Free" : item?.amount}
                        </span>
                      </div>
                    </div>
                    <p style={{ border: "1px solid #efefef" }}></p>
                    <div className="dropdown_emi">
                      <div
                        className="dropdown_emi_header"
                        onClick={toggleDropdown}
                      >
                        <p>Installment</p>
                        <IoMdArrowDropdown />
                      </div>

                      {isDropdownOpen && (
                        <>
                          {" "}
                          <p style={{ border: "1px solid #efefef" }}></p>
                          <div className="dropdown_emi_lower">
                            <div className="dropdown_emi_lower_container">
                              {emi_data.map((item, index) => (
                                <div className="dropdown_emi_box" key={index}>
                                  <p>{item.emi_no}</p>
                                  <div className="emi_payment">
                                    <p>Due Date:</p>
                                    <p>{item.due_date}</p>
                                  </div>
                                  <div className="emi_payment">
                                    <p>Paid Date:</p>
                                    <p>{item.paid_date}</p>
                                  </div>
                                  <div className="emi_payment">
                                    <p>Amount:</p>
                                    <p>{item.emi_amount}</p>
                                  </div>

                                  <div className="emi_buttons">
                                    {" "}
                                    {index === 0 && (
                                      <button className="emi_paid_button">
                                        Paid
                                      </button>
                                    )}
                                    {index === 1 && (
                                      <button className="emi_paid_button">
                                        Paid
                                      </button>
                                    )}
                                    {index === 2 && (
                                      <button className="emi_pay_button">
                                        Pay Now
                                      </button>
                                    )}
                                  </div>

                                  {/* {index === 3 && <button>Button 1</button>}
                                  {index === 4 && <button>Button 1</button>}
                                  {index === 5 && <button>Button 1</button>} */}
                                </div>
                              ))}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                    <div className="failed_box_lower">
                      <p>
                        Note:- In case the money has been deducted from your
                        account, you will receive a refund. Don't worry, your
                        money is safe.{" "}
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </Wrapper>
      </div>
      <Footer />
    </>
  );
};

export default MyPurchase;

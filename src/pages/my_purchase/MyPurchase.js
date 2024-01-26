import React, { useContext, useEffect } from "react";
import "./MyPurchase.css";
import Wrapper from "../../components/Wrapper/Wrapper";
import purchase_img from "../../assets/purchase_img.png";
import { GrDownload } from "react-icons/gr";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { CoursesData } from "../../context/courses/Courses";
import { useNavigate } from "react-router-dom";
import { Category } from "@mui/icons-material";

const MyPurchase = () => {

  const { myPurchaseData, myPurchase } = useContext(CoursesData)

  useEffect(() => { myPurchase() }, [])


  const successfull_purchase = [
    {
      orderId: "SDPB3/001",
      status: "Successfull",
      img: purchase_img,
      title: "फ़तेह बैच For Chandigarh JBT PRT 2023",
      amount: "1,999",
    },
    {
      orderId: "SDPB3/001",
      status: "Successfull",
      img: purchase_img,
      title: "फ़तेह बैच For Chandigarh JBT PRT 2023",
      amount: "1,999",
    },
    {
      orderId: "SDPB3/001",
      status: "Successfull",
      img: purchase_img,
      title: "फ़तेह बैच For Chandigarh JBT PRT 2023",
      amount: "1,999",
    },
    {
      orderId: "SDPB3/001",
      status: "Successfull",
      img: purchase_img,
      title: "फ़तेह बैच For Chandigarh JBT PRT 2023",
      amount: "1,999",
    },
    {
      orderId: "SDPB3/001",
      status: "Successfull",
      img: purchase_img,
      title: "फ़तेह बैच For Chandigarh JBT PRT 2023",
      amount: "1,999",
    },
  ];

  const failed_purchase = [
    {
      orderId: " SDPB3/001",
      status: "Failed",
      img: purchase_img,
      title: "फ़तेह बैच For Chandigarh JBT PRT 2023",
      amount: "1,999",
    },
    {
      orderId: " SDPB3/001",
      status: "Failed",
      img: purchase_img,
      title: "फ़तेह बैच For Chandigarh JBT PRT 2023",
      amount: "1,999",
    },
    {
      orderId: " SDPB3/001",
      status: "Failed",
      img: purchase_img,
      title: "फ़तेह बैच For Chandigarh JBT PRT 2023",
      amount: "1,999",
    },
    {
      orderId: " SDPB3/001",
      status: "Failed",
      img: purchase_img,
      title: "फ़तेह बैच For Chandigarh JBT PRT 2023",
      amount: "1,999",
    },
    {
      orderId: " SDPB3/001",
      status: "Failed",
      img: purchase_img,
      title: "फ़तेह बैच For Chandigarh JBT PRT 2023",
      amount: "1,999",
    },
  ];

  const navigate = useNavigate()

  return (
    <>
      <Navbar />
      <div className="mypurchase_wrapper">
        <Wrapper>
          <p style={{ fontWeight: "500" }}>
            <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Home</span> {">"}  <span style={{ cursor: 'pointer' }} onClick={() => navigate('/my-profile')}>My Profile</span> {">"}{" "}
            <span className="primary_color"> My Purchase</span>
          </p>
          <div className="mypurchase_container">
            <div className="successfull_purchase">
              {myPurchaseData?.map((item, index) => (
                item?.paymentStatus == 'success' ? (<div className="purchase_box" key={index}>
                  <div className="purchase_box_upper">
                    <p>Order ID: {item?.orderId}</p>
                    <p className="purchase_successfull">{item.paymentStatus}</p>
                  </div>
                  <p style={{ border: "1px solid #efefef" }}></p>
                  <div className="purchase_box_mid">
                    <img width="100px" height='50' src={item?.batchDetails?.banner[0]?.fileLoc} alt="" />
                    <div className="purchase_detail">
                      <p>{item?.batchDetails?.batchName}</p>
                      <p>
                        Payment Amount:{" "}
                        <span style={{ color: "var(--textGray)" }}>
                          {item?.amount == 0 ? 'Free' : item?.amount}
                        </span>
                      </p>
                    </div>
                  </div>
                  <p style={{ border: "1px solid #efefef" }}></p>
                  <div className="purchase_box_lower">
                    <button className="purchase_download_btn">
                      <GrDownload /> Download Invoice
                    </button>
                    <button className="purchase_batch_btn" onClick={() => navigate(`/${item?.category?.categorySlug}/${item?.batchDetails?.batchSlug}`)}>Go To Batch</button>
                  </div>
                </div>) : <div className="purchase_box" key={index}>
                  {" "}
                  <div className="purchase_box_upper">
                    <p>Order ID: {item.orderId}</p>
                    <p className="purchase_failed">{item.paymentStatus}</p>
                  </div>
                  <p style={{ border: "1px solid #efefef" }}></p>
                  <div className="purchase_box_mid">
                    <img src={item?.batchDetails?.banner[0]?.fileLoc} alt="" />
                    <div className="purchase_detail">
                      <p>{item?.batchDetails?.batchName}</p>
                      <span style={{ color: "var(--textGray)" }}>
                        {item?.amount == 0 ? 'Free' : item?.amount}
                      </span>
                    </div>
                  </div>
                  <p style={{ border: "1px solid #efefef" }}></p>
                  <div className="failed_box_lower">
                    <p>
                      Note:- In case the money has been deducted from your
                      account, you will receive a refund. Don't worry, your
                      money is safe.{" "}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="failed_purchase">
              {/* {failed_purchase.map((item, index) => (
                <div className="purchase_box" key={index}>
                  {" "}
                  <div className="purchase_box_upper">
                    <p>Order ID: {item.orderId}</p>
                    <p className="purchase_failed">{item.status}</p>
                  </div>
                  <p style={{ border: "1px solid #efefef" }}></p>
                  <div className="purchase_box_mid">
                    <img src={item?.batchDetails?.banner?.fileLoc} alt="" />
                    <div className="purchase_detail">
                      <p>{item?.batchDetails?.batchName}</p>
                      <span style={{ color: "var(--textGray)" }}>
                        {item?.amount}
                      </span>
                    </div>
                  </div>
                  <p style={{ border: "1px solid #efefef" }}></p>
                  <div className="failed_box_lower">
                    <p>
                      Note:- In case the money has been deducted from your
                      account, you will receive a refund. Don't worry, your
                      money is safe.{" "}
                    </p>
                  </div>
                </div>
              ))} */}
            </div>
          </div>
        </Wrapper >
      </div >
      <Footer />
    </>
  );
};

export default MyPurchase;

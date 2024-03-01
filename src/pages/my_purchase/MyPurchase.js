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
import axios from "axios";

const MyPurchase = () => {

  const { myPurchaseData, myPurchase, reInitiatePayment } = useContext(CoursesData)

  const isLoggedIn = localStorage.getItem('isLoggedIn')

  useEffect(() => {
    if (isLoggedIn) {
      myPurchase()
    }
    else {
      navigate('/login')
    }
  }, []);

  // useEffect(() => { myPurchase() }, [])

  const handleInvoice = async (e, url, id) => {
    e.preventDefault();
    if (url == "") {
      const token = localStorage.getItem("token");
      const authToken = token;
      const config = {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${authToken ? authToken : ""}`,
        },
      };
      // console.log("API RESULT => " + process.env.REACT_APP_PRODUCTION_LIVE_URL);
      axios
        .get(
          `${process.env.REACT_APP_PRODUCTION_LIVE_URL}/webContains/getInVoiceUrl/${id}`,
          config
        )
        .then((res) => {
          if (res.data.status) {
            // setInvoiceUrl(res?.data?.data)
            window.open(res.data?.data, '_blank')
          }

        })
        .catch((e) => console.log(e));

    }
    else {
      window.open(url, '_blank')

    }
  }


  const handleRepayment = (id) => {
    // console.log();
    console.log(id);
    reInitiatePayment(id);

  }
  const navigate = useNavigate()
  // console.log("TT", myPurchaseData)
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
                    {/* <button className="purchase_download_btn" onClick={() => alert("Coming Soon...")}> */}
                    <button className="purchase_download_btn" onClick={(e) => handleInvoice(e, item?.invoice)}>
                      <GrDownload /> Download Invoice
                    </button>
                    <button className="purchase_batch_btn" onClick={() => navigate(`/my-courses/${item?.batchDetails?.batchSlug}`)}>Let's Study</button>
                  </div>
                </div>) : <div className="purchase_box" key={index}>
                  {" "}
                  <div className="purchase_box_upper">
                    <p>Order ID: {item.orderId}</p>
                    <p className="purchase_failed">{item.paymentStatus}</p>
                  </div>
                  <p style={{ border: "1px solid #efefef" }}></p>
                  <div className="purchase_box_mid">
                    <img width="100px" height='50' src={item?.batchDetails?.banner[0]?.fileLoc} alt="" />
                    <div className="purchase_detail">
                      <p>{item?.batchDetails?.batchName}</p>
                      <span style={{ color: "var(--textGray)" }}>
                        {item?.amount == 0 ? 'Free' : item?.amount}
                      </span>
                    </div>
                  </div>
                  <p style={{ border: "1px solid #efefef" }}></p>
                  <div className="failed_box_lower">
                    {/* <p>
                      Note:- In case the money has been deducted from your
                      account, you will receive a refund. Don't worry, your
                      money is safe.{" "}
                    </p> */}
                    {/* {(item.platform == 'website' && item?.courseOrderId != "") &&
                      <button className="pay_again_btn" onClick={() => handleRepayment(item?.courseOrderId)}>
                        Pay Again
                      </button>
                    } */}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </Wrapper >
      </div >
      <Footer />
    </>
  );
};

export default MyPurchase;

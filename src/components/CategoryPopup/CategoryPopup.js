import React from "react";
import "../EmailPopup/EmailPopup.css";
import { IoMdClose } from "react-icons/io";

const CategoryPopup = () => {
  const categoryList = [
    {
      index: 0,
      title: "All",
    },
    {
      index: 1,
      title: "Category 1",
    },
    {
      index: 2,
      title: "Category 1",
    },
    {
      index: 3,
      title: "Category 1",
    },
    {
      index: 4,
      title: "Category 1",
    },
  ];
  return (
    <>
      {" "}
      <div
        className="emailnoti-wrapper"
        data-aos="fade-left"
        data-aos-offset="500"
        data-aos-duration="500"
      >
        <div className="emailnoti-container">
          <div className="emailnoti-upper">
            <h1>Choose Your Category</h1>
            <IoMdClose
              className="noti-close-icon"
              //   onClick={() =>
              //     setShowPopups({
              //       email: false,
              //       addEmail: false,
              //       name: false,
              //       pushNotification: false,
              //     })
              //   }
            />
          </div>
          <div className="emailnoti-lower">
            {/* <img src={emailIcon} alt="icon" /> */}
            <div className="category-list">
              {categoryList.map((item, index) => (
                <p key={index}>{item.title}</p>
              ))}
            </div>
            <button
              className="addemail-btn"
              //   onClick={() =>
              //     setShowPopups({
              //       email: false,
              //       addEmail: true,
              //       name: false,
              //       pushNotification: false,
              //     })
              //   }
            >
              CONFIRM
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CategoryPopup;

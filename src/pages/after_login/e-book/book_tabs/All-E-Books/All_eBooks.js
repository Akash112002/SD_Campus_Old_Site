import React, { useEffect, useState } from "react";
import E_Book_Box from "../../../../../components/E_Book_Box/E_Book_Box";
import "./All_ebooks.css";
import { MdTune } from "react-icons/md";
import { IoMdArrowDropdown } from "react-icons/io";
import { CircularProgress } from "@mui/material";
import { LuMinus, LuPlus } from "react-icons/lu";

const All_eBooks = ({ ebooks, setFilter }) => {
  const filter_options = ["PGT", "TGT", "DSSSB", "CTET", "UPTET"];

  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <div className="all_ebook_wrapper">
        <div className="all_ebook_container">
          <div className="all_ebook_upper" data-aos="fade-left">
            <>
              <div className="filter-container">
                {" "}
                <p className="ebook-filter" onClick={toggleDropdown}>
                  <MdTune />
                  Filters
                  <IoMdArrowDropdown />
                </p>{" "}
                <div className="phone_filter">
                  {isOpen && (
                    <div className="booklist_filter_box">
                      <h3>Filters</h3>
                      <div
                        // onClick={() => {
                        //   if (categoryWithSub?.data?.subCategories?.length > 0)
                        //     setShow((prev) => ({
                        //       ...prev,
                        //       subCategory: !show?.subCategory,
                        //     }));
                        // }}
                        style={{ cursor: "pointer" }}
                      >
                        <p className="cat_title">
                          {/* {categoryWithSub?.data?.category?.title} */}
                          akash
                        </p>
                        <LuPlus />
                        {/* {categoryWithSub?.data?.subCategories?.length > 0 &&
                          (show?.subCategory ? <LuMinus /> : <LuPlus />)} */}
                      </div>
                      <p style={{ border: "1px solid #dfdfdf" }}></p>
                      {/* {show?.subCategory &&
                        (categoryWithSub?.data?.subCategories?.length > 0
                          ? categoryWithSub?.data?.subCategories?.map(
                              (item, index) => {
                                return ( */}
                      <>
                        <div
                        // key={index}
                        // onClick={(e) => {
                        //   e.preventDefault();
                        //   navigate(`/c/${slug}/${item?.slug}`);
                        // }}
                        >
                          <label>{/* {item?.title} */}akash 2</label>
                          <input
                            // id={`subcategory-${index}`}
                            type="radio"
                            name="subcategory"
                            // checked={item?.slug === subCategorySlug}
                          />
                        </div>
                      </>
                      {/* );
                              }
                            )
                          : "")} */}
                      <p style={{ border: "1px solid #dfdfdf" }}></p>
                      <div
                        // onClick={() => {
                        //   setShow((prev) => ({
                        //     ...prev,
                        //     tags: !show?.tags,
                        //   }));
                        // }}
                        style={{ cursor: "pointer" }}
                      >
                        {" "}
                        <p className="cat_title">Tags</p>{" "}
                        {/* {show?.tags ? <LuMinus /> : <LuPlus />} */}
                        <LuPlus />
                      </div>
                      <p style={{ border: "1px solid #dfdfdf" }}></p>
                      {/* {show?.tags && ( */}
                      <>
                        <div
                        // onClick={() => {
                        //   console.log("Hello");
                        //   setFilter((prev) => ({
                        //     ...prev,
                        //     tags: "All",
                        //   }));
                        // }}
                        >
                          <label>All</label>
                          <input
                            id={"all"}
                            name="tags"
                            type="radio"
                            // defaultChecked={true}
                          />
                        </div>
                        {/* {tagsArray?.map((item, index) => {
                          return ( */}
                        <div
                        // key={index}
                        // onClick={() => {
                        //   setFilter((prev) => ({
                        //     ...prev,
                        //     tags: item?.key,
                        //   }));
                        // }}
                        >
                          {/* <label for={`tags-${index}`}>{item?.name}</label> */}
                          <label>akashhhh</label>
                          <input
                            // id={`tags-${index}`}
                            name="tags"
                            type="radio"
                          />
                        </div>
                        {/* );
                        })} */}
                      </>
                      {/* // )} */}
                      <p style={{ border: "1px solid #dfdfdf" }}></p>
                      <div
                        // onClick={() => {
                        //   setShow((prev) => ({
                        //     ...prev,
                        //     price: !show?.price,
                        //   }));
                        // }}
                        style={{ cursor: "pointer" }}
                      >
                        <p className="cat_title"> Price</p>
                        {/* {show?.price ? <LuMinus /> : <LuPlus />} */}
                        <LuPlus />
                      </div>
                      <p style={{ border: "1px solid #dfdfdf" }}></p>
                      {/* {show?.price && ( */}
                      <>
                        <div
                        // onClick={() => {
                        //   setFilter((prev) => ({
                        //     ...prev,
                        //     price: {
                        //       price_min: 0,
                        //       price_max: 999,
                        //     },
                        //   }));
                        // }}
                        >
                          <label>0-999</label>
                          <input type="radio" name="price" />
                        </div>
                        <div
                        // onClick={() => {
                        //   setFilter((prev) => ({
                        //     ...prev,
                        //     price: {
                        //       price_min: 999,
                        //       price_max: 1999,
                        //     },
                        //   }));
                        // }}
                        >
                          <label>999-1999</label>
                          <input type="radio" name="price" />
                        </div>
                        <div
                        // onClick={() => {
                        //   setFilter((prev) => ({
                        //     ...prev,
                        //     price: {
                        //       price_min: 1999,
                        //       price_max: 999999,
                        //     },
                        //   }));
                        // }}
                        >
                          <label>1999+</label>
                          <input type="radio" name="price" />
                        </div>
                      </>
                      {/* // )} */}
                      <p style={{ border: "1px solid #dfdfdf" }}></p>
                      <div
                        // onClick={() => {
                        //   setShow((prev) => ({
                        //     ...prev,
                        //     language: !show?.language,
                        //   }));
                        // }}
                        style={{ cursor: "pointer" }}
                      >
                        <p className="cat_title">Language</p>
                        {/* {show?.language ? <LuMinus /> : <LuPlus />} */}
                        <LuMinus />
                      </div>
                      <p style={{ border: "1px solid #dfdfdf" }}></p>
                      {/* {show?.language && ( */}
                      <>
                        {" "}
                        <div
                        // onClick={() => {
                        //   setFilter((prev) => ({
                        //     ...prev,
                        //     language: "en",
                        //   }));
                        // }}
                        >
                          <label>English</label>
                          <input type="radio" name="language" />
                        </div>
                        <div
                        // onClick={() => {
                        //   setFilter((prev) => ({
                        //     ...prev,
                        //     language: "hi",
                        //   }));
                        // }}
                        >
                          <label>Hindi</label>
                          <input type="radio" name="language" />
                        </div>
                        <div
                        // onClick={() => {
                        //   setFilter((prev) => ({
                        //     ...prev,
                        //     language: "enhi",
                        //   }));
                        // }}
                        >
                          <label>English+Hindi</label>
                          <input type="radio" name="language" />
                        </div>
                      </>
                      {/* // )} */}
                      <p style={{ border: "1px solid #dfdfdf" }}></p>
                      <div className="filter_btns">
                        <button
                          className="filter-reset-btn"
                          // onClick={() => handleReset()}
                        >
                          Reset
                        </button>
                        <button className="filter-spply-btn">Apply</button>
                      </div>
                    </div>
                  )}
                </div>
                {filter_options.map((item) => (
                  <p className="filter-opt">{item}</p>
                ))}
              </div>
            </>
          </div>
          <div className="all_ebook_lower" data-aos="fade-up">
            {" "}
            <E_Book_Box ebooks={ebooks} />
          </div>
        </div>
      </div>
    </>
  );
};

export default All_eBooks;

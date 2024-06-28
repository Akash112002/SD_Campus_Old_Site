import React, { useEffect, useState } from "react";
import E_Book_Box from "../../../../../components/E_Book_Box/E_Book_Box";
import "./All_ebooks.css";
import { MdTune } from "react-icons/md";
import { IoMdArrowDropdown } from "react-icons/io";
import { CircularProgress } from "@mui/material";

const All_eBooks = ({ ebooks, setFilter }) => {
  const filter_options = ["PGT", "TGT", "DSSSB", "CTET", "UPTET"];

  return (
    <>
      <div className="all_ebook_wrapper">
        <div className="all_ebook_container">
          <div className="all_ebook_upper" data-aos="fade-left">
            <>
              <div className="filter-container">
                {" "}
                <p className="ebook-filter">
                  <MdTune />
                  Filters
                  <IoMdArrowDropdown />
                </p>{" "}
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

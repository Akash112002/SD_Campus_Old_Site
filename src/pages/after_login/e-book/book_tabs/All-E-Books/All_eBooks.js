import React from "react";
import E_Book_Box from "../../../../../components/E_Book_Box/E_Book_Box";
import "./All_ebooks.css";

const All_eBooks = () => {
  const filter_options = ["PGT", "TGT", "DSSSB", "CTET", "UPTET"];
  return (
    <>
      <div className="all_ebook_wrapper">
        <div className="all_ebook_container">
          <div className="all_ebook_upper">
            <>
              <p>FILTER</p>{" "}
              {filter_options.map((item) => (
                <p>{item}</p>
              ))}
            </>
          </div>
          <div className="all_ebook_lower">
            {" "}
            <E_Book_Box />
          </div>
        </div>
      </div>
    </>
  );
};

export default All_eBooks;

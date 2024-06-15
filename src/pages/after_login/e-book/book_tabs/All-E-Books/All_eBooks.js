import React from "react";
import E_Book_Box from "../../../../../components/E_Book_Box/E_Book_Box";
import "./All_ebooks.css";
import { MdTune } from "react-icons/md";
import { IoMdArrowDropdown } from "react-icons/io";

const All_eBooks = ({ ebooks }) => {
  const filter_options = ["PGT", "TGT", "DSSSB", "CTET", "UPTET"];
  const dataa = [
    {
      id: "666416efbc7232fdffccb8b7",
      title: "Second E Book",
      chapterCount: 0,
      keyFeatures: [
        "Comprehensive Study Material: Prepare effectively for the UP PGT Pre-Primary Education Taxonomy Exam with our solved and practice sets.",
        "Comprehensive Study Material: Prepare effectively for the UP PGT Pre-Primary Education Taxonomy Exam with our solved and practice sets.",
      ],
      category: {
        id: "654df07d528402ff02ab581e",
        title: "Category65",
        slug: "category65",
      },
      categories: [
        {
          id: "654df07d528402ff02ab581e",
          title: "Category65",
          slug: "category65",
        },
      ],

      parentCategory: "",
      slug: "second-e-book",
      preview:
        "https://d1mbj426mo5twu.cloudfront.net/lectureResource/ALL+IN+ONE+GUIDE+SAINIK+SCHOOL+CLASS+6+%28HINDI+MEDIUM%29/ALL+IN+ONE+GUIDE+SAINIK+SCHOOL+CLASS+6+%28HINDI+MEDIUM%29_1712659834.pdf",
      banner:
        "https://d1mbj426mo5twu.cloudfront.net/Batches/Combo_Batch_%28JNV_%7C%7C_Sainik_%7C%7C_RMS_%7C%7C_RIMC%29_Entrance_Exam_Two_Year_Program_For_Class_6/Combo_Batch_%28JNV_%7C%7C_Sainik_%7C%7C_RMS_%7C%7C_RIMC%29_Entrance_Exam_Two_Year_Program_For_Class_6_1717151176.jpeg",
      shareLink: {
        link: "https://links.sdcampus.com/5kaA",
        text: "Second E Book",
      },
      regularPrice: "100",
      language: "hi",
      salePrice: "98",
      averageRating: "0.0",
    },
    {
      id: "6664165dbc7232fdffccb8ae",
      title: "first E book",
      chapterCount: 0,
      keyFeatures: [
        "Comprehensive Study Material: Prepare effectively for the UP PGT Pre-Primary Education Taxonomy Exam with our solved and practice sets",
        "Comprehensive Study Material: Prepare effectively for the UP PGT Pre-Primary Education Taxonomy Exam with our solved and practice sets",
      ],
      category: {
        id: "663a0f69c1e5554fa8ff170e",
        title: "SSC Paper",
        slug: "ssc-paper",
      },
      categories: [
        {
          id: "663a0f69c1e5554fa8ff170e",
          title: "SSC Paper",
          slug: "ssc-paper",
        },
      ],
      parentCategory: "",
      slug: "first-e-book",
      preview:
        "https://dw0mzuxqr90mw.cloudfront.net/65ff2edb84656bbb23a4642786611218ae3cc432dee81563400a949c3e6cd2cf?Expires=1720756231&Key-Pair-Id=K38E85MZRMKCBV&Signature=KTbYbAmasdATm3lTadOM3diEEKwywSe9i6L8YDlodgf73it2VBp4t7096eQh-CR983WPyPckcMb~8AC7STHwHdFnnWZeGDB3XXsXS~T4e~u1gYqPLafjDgpKcdEANNVMjxa3BaJbdmgVQo3qTPY31-ohAL8wIOyKtfc370AjWr--UsiPNN~dFtIfUTMQqVOXgujFlsFRfE42uC8pUesAikoOC5f2sPCE5HUe5jvu83m8zRdxGOYTWA4iKwmfzxw4NQGJUvfk-QvN09R0j6~xbplaFULWTl2PsnDCMss4s3Ep7ejHSfvDvWDcZGpt1u9w3I-d2Wfghpb1NwmOK5TVEQ__",
      banner:
        "https://d1mbj426mo5twu.cloudfront.net/Batches/Combo_Batch_%28JNV_%7C%7C_Sainik_%7C%7C_RMS_%7C%7C_RIMC%29_Entrance_Exam_Two_Year_Program_For_Class_6/Combo_Batch_%28JNV_%7C%7C_Sainik_%7C%7C_RMS_%7C%7C_RIMC%29_Entrance_Exam_Two_Year_Program_For_Class_6_1717151176.jpeg",
      shareLink: {
        link: "https://links.sdcampus.com/v6dQ",
        text: "first E book",
      },
      regularPrice: "120",
      language: "en",
      salePrice: "110",
      averageRating: "0.0",
    },
  ];

  return (
    <>
      <div className="all_ebook_wrapper">
        <div className="all_ebook_container">
          <div className="all_ebook_upper" data-aos="fade-left">
            <>
              <p className="ebook-filter">
                <MdTune />
                Filters
                <IoMdArrowDropdown />
              </p>{" "}
              {filter_options.map((item) => (
                <p className="filter-opt">{item}</p>
              ))}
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

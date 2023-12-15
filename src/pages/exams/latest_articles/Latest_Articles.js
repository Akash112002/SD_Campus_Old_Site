import React from "react";
import "./Latest_Articles.css";
import article1 from "../../../assets/exmas/article1.png";
import article2 from "../../../assets/exmas/article2.png";
import Wrapper from "../../../components/Wrapper/Wrapper";
import { MdOutlineDateRange } from "react-icons/md";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { useNavigate } from "react-router-dom";

const Latest_Articles = ({ blog }) => {
  const navigate = useNavigate()
  const latest_articles = [
    {
      title:
        "General English Practice Sets Exam Warrior Series (English Medium)",
      img: article1,
      catergory: "DSSB",
      date: "7 December 2023",
    },
    {
      title:
        "General English Practice Sets Exam Warrior Series (English Medium)",
      img: article2,
      catergory: "DSSB",
      date: "7 December 2023",
    },
    {
      title:
        "General English Practice Sets Exam Warrior Series (English Medium)",
      img: article1,
      catergory: "DSSB",
      date: "7 December 2023",
    },
    {
      title:
        "General English Practice Sets Exam Warrior Series (English Medium)",
      img: article2,
      catergory: "DSSB",
      date: "7 December 2023",
    },
    {
      title:
        "General English Practice Sets Exam Warrior Series (English Medium)",
      img: article1,
      catergory: "DSSB",
      date: "7 December 2023",
    },
    {
      title:
        "General English Practice Sets Exam Warrior Series (English Medium)",
      img: article2,
      catergory: "DSSB",
      date: "7 December 2023",
    },
    {
      title:
        "General English Practice Sets Exam Warrior Series (English Medium)",
      img: article1,
      catergory: "DSSB",
      date: "7 December 2023",
    },
    {
      title:
        "General English Practice Sets Exam Warrior Series (English Medium)",
      img: article1,
      catergory: "DSSB",
      date: "7 December 2023",
    },
  ];

  return (
    <>
      <div className="article_wrapper">
        <Wrapper>
          <h1 className="article_title">Latest Articles</h1>
          <div className="article_container">
            {/* {latest_articles.map((item, index) => ( */}
            {blog?.map((item, index) => (
              <div className="article_box" data-aos="fade-right">
                <img src={latest_articles[0].img} alt="article_img" />
                <h2>{item.title?.rendered}</h2>
                <div className="article_lower">
                  <div className="box_lower_left">
                    {/* <div className="box_left_upper">{item.catergory}</div> */}
                    <div className="box_left_lower">
                      <MdOutlineDateRange
                        size={18}
                        style={{ color: "var(--textGray)" }}
                      />
                      {item.date}
                    </div>
                  </div>

                  <button className="article_readmore_btn" onClick={() => {
                    navigate(`/exams/${item?.slug}`, {
                      state: {
                        id: item?.id
                      }
                    })
                  }}>Read More</button>
                </div>
              </div>
            ))}
          </div>
        </Wrapper>
        <div className="pagination">
          <Stack spacing={2}>
            <Pagination count={10} variant="outlined" color="secondary" />
          </Stack>
        </div>
      </div>
    </>
  );
};

export default Latest_Articles;

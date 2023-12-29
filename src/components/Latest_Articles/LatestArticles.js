import React from "react";
import "./LatestArticles.css";
import { RiMenu3Fill } from "react-icons/ri";
import { FaAngleRight } from "react-icons/fa6";

const LatestArticles = () => {
  const latest_articles = [
    {
      id: 0,
      name: "Prelims Test series 2022",
    },
    {
      id: 1,
      name: "Distance Learning Program",
    },
    {
      id: 2,
      name: "Prepare For State PCS",
    },
    {
      id: 3,
      name: "Practice Quiz",
    },
    {
      id: 4,
      name: "Mains Answer Writing PracticePrelims Test series 2022",
    },
    {
      id: 5,
      name: "Mains Answer Writing Practice",
    },
    {
      id: 6,
      name: "Daily Current Affairs and Editorials",
    },
  ];

  return (
    <>
      <div className="article_compo" data-aos="fade-left">
        <div className="article_compo_box">
          <div className="article_compo_upper">
            <h3>LATEST ARTICLE</h3>
            <RiMenu3Fill />
          </div>

          <div className="article_compo_lower">
            {latest_articles.map((item, index) => (
              <>
                <div className="article_down_box">
                  <p>{item.name}</p>
                  <FaAngleRight style={{ cursor: "pointer" }} />
                </div>
                <p
                  style={{
                    border: "1px solid #DFDFDF",
                    marginTop: "5px",
                  }}
                ></p>
              </>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default LatestArticles;

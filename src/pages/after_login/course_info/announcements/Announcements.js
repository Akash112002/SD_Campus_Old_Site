import React from "react";
import "./Announcements.css";
import Wrapper from "../../../../components/Wrapper/Wrapper";

const Announcements = () => {
  const announcements = [
    {
      title: "Hindi Shahiyat GKT SIR",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      date: "09 December 2023",
    },
    {
      title: "Hindi Shahiyat GKT SIR",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      date: "09 December 2023",
    },
    {
      title: "Hindi Shahiyat GKT SIR",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      date: "09 December 2023",
    },
    {
      title: "Hindi Shahiyat GKT SIR",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      date: "09 December 2023",
    },
    {
      title: "Hindi Shahiyat GKT SIR",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      date: "09 December 2023",
    },
    {
      title: "Hindi Shahiyat GKT SIR",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      date: "09 December 2023",
    },
    {
      title: "Hindi Shahiyat GKT SIR",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      date: "09 December 2023",
    },
    {
      title: "Hindi Shahiyat GKT SIR",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      date: "09 December 2023",
    },
    {
      title: "Hindi Shahiyat GKT SIR",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      date: "09 December 2023",
    },
    {
      title: "Hindi Shahiyat GKT SIR",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      date: "09 December 2023",
    },
    {
      title: "Hindi Shahiyat GKT SIR",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      date: "09 December 2023",
    },
    {
      title: "Hindi Shahiyat GKT SIR",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      date: "09 December 2023",
    },
  ];
  return (
    <>
      <div className="announce_wrapper">
        <Wrapper>
          <div className="announce_container">
            {announcements.map((item, index) => (
              <div className="announce_box" key={index}>
                <div className="announce_descrip">
                  <h2>{item.title}</h2>
                  <p>{item.content}</p>
                </div>
                <p>{item.date}</p>
              </div>
            ))}
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default Announcements;

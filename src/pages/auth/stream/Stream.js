import React, { useContext, useEffect, useState } from "react";
import "./Stream.css";
import police from "../../../assets/login/police.png";
import civil from "../../../assets/login/civil.png";
import entrance from "../../../assets/login/entrance.png";
import railway from "../../../assets/login/railway.png";
import ssc from "../../../assets/login/ssc.png";
import teacher from "../../../assets/login/teacher.png";
import Wrapper from "../../../components/Wrapper/Wrapper";
import { CoursesData } from "../../../context/courses/Courses";
import { NavLink, useSearchParams } from "react-router-dom";

const Stream = () => {

  const [searchParams, setSearchParams] = useSearchParams();
  const refer = searchParams.get('refer')
  const stream = [
    {
      title: "Police Exam",
      img: police,
    },
    {
      title: "SSC Exam",
      img: ssc,
    },
    {
      title: "Teacher Exam",
      img: teacher,
    },
    {
      title: "Entrance Exam",
      img: entrance,
    },
    {
      title: "Civil Exam",
      img: civil,
    },
    {
      title: "Railway Exam",
      img: railway,
    },
  ];
  const { updateUserStream, updateUserlanguage, getAllCategory, category } = useContext(CoursesData);
  const [language, setLanguage] = useState("");
  const [streamList, setStreamList] = useState([]);

  useEffect(() => { getAllCategory() }, [])

  const handleStreammList = (data) => {
    setStreamList(data?.name);
    // if (streamList?.includes(data?.title)) {
    //   let newArr = streamList?.filter((item) => item !== data?.title);
    //   setStreamList(newArr);
    // } else {
    //   setStreamList(data?.title);
    // }
  };

  const handleSave = () => {
    updateUserStream(streamList, refer);
    updateUserlanguage(language, refer);
  };
  console.log('STREAM', category)
  return (
    <>
      <div className="stream_wrapper">
        <div className="lang_wrapper">
          <h2>Choose your medium</h2>
          <div className="lang_container">
            <div className="english" style={{ border: language == 'en' ? '2px solid black' : '' }} onClick={() => setLanguage("en")}>
              <p className="lang">A</p>
              <p>English</p>
            </div>
            <div className="hindi" style={{ border: language == 'hi' ? '2px solid black' : '' }} onClick={() => setLanguage("hi")}>
              <p className="lang">अ</p>
              <p>Hindi</p>
            </div>
          </div>
        </div>

        <div className="select_stream">
          <h2>Select your stream</h2>
          <div className="stream_container">
            {category?.data?.map((item, index) => (
              <div
                className="stream_box"
                key={index}
                style={{ border: item?.name == streamList ? '2px solid black' : '' }}
                onClick={() => {
                  handleStreammList(item);
                }}
              >
                <img src={item?.banner} alt="" />
                <p>{item?.name}</p>
              </div>
            ))}
          </div>
        </div>
        <NavLink to="/">
          <div className="stream_btn">
            <button onClick={() => handleSave()}>Save & Continue</button>
          </div>
        </NavLink>
      </div>
    </>
  );
};

export default Stream;

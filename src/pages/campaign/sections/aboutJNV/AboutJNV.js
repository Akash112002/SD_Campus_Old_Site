import React from "react";
import "./AboutJNV.css";
import jnvImg from "../../../../assets/campaign/aboutJNV.png";

const AboutJNV = () => {
  const modalsShown = localStorage.getItem('modalsShownForCounselling');
  return (
    <>
      <div className="about_jnv_container">
        <div className="about_jnv_left">
          <h1>What is JNV School Entrance Examination?</h1>
          <p>
            {" "}
            Jawahar Navodaya Vidyalaya (JNV) schools are central government
            schools in India that are managed by an autonomous organization
            called Navodaya Vidyalaya Samiti. Navodaya Vidyalaya Samiti operates
            under the Ministry of Education, Government of India.
          </p>

          <p>
            There are currently 661 JNV schools spread across different states
            in India. All the JNV schools are affiliated with the Central Board
            of Secondary Education (CBSE). The Navodaya Vidyalaya Samiti
            releases admission forms every year for students seeking admission
            into Class 6 and Class 9 in various JNV schools.
          </p>
          <button onClick={() => {
            // window.location.href = ""
            localStorage.setItem('modalsShownForCounselling', 'true');
          }}>Book Free Demo!</button>
        </div>
        <div className="about_jnv_right">
          <img src={jnvImg} alt="" />
        </div>
      </div>
    </>
  );
};

export default AboutJNV;

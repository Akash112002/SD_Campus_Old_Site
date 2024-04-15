import React from "react";
import "./Testimonials.css";
import testiImg from "../../../assets/campaign/testi.png";
import playbtn from "../../../assets/campaign/playbtn.png";
import iconupper from "../../../assets/campaign/iconupper.png";
import iconlower from "../../../assets/campaign/iconlower.png";

const Testimonials = () => {
  const testimonials = [
    {
      descrip:
        "SD Campus has been a game-changer for me! The affordability combined with top-notch education is unmatched. The faculty is  outstanding, providing personalized attention that has truly enhanced my learning experience. I’m confident that SD Campus is paving the way for  my success in the upcoming board exams. Choosing SD Campus for my child & education was one of the best   decisions we made. ",
      name: "Anuj Rai",
      rank: "AIR 30",
      state: "Uttar Pardesh",
    },
    {
      descrip:
        "SD Campus has been a game-changer for me! The affordability combined with top-notch education is unmatched. The faculty is  outstanding, providing personalized attention that has truly enhanced my learning experience. I’m confident that SD Campus is paving the way for  my success in the upcoming board exams. Choosing SD Campus for my child & education was one of the best   decisions we made. ",
      name: "Anuj Rai",
      rank: "AIR 30",
      state: "Uttar Pardesh",
    },
    {
      descrip:
        "SD Campus has been a game-changer for me! The affordability combined with top-notch education is unmatched. The faculty is  outstanding, providing personalized attention that has truly enhanced my learning experience. I’m confident that SD Campus is paving the way for  my success in the upcoming board exams. Choosing SD Campus for my child & education was one of the best   decisions we made. ",
      name: "Anuj Rai",
      rank: "AIR 30",
      state: "Uttar Pardesh",
    },
  ];

  return (
    <>
      <div className="camp_testi_wrapper">
        <h1>
          Student{" "}
          <span style={{ color: " rgba(228, 110, 48, 1)" }}>Testimonials</span>
        </h1>
        <div className="camp_testi_container">
          {testimonials.map((item, index) => (
            <div className="testi_box" key={index}>
              <div className="testi_box_left">
                <div className="left_img">
                  {" "}
                  <img src={testiImg} alt="testimonial" className="testi_img" />
                  <img src={playbtn} alt="playbtn" className="testi_play_btn" />
                </div>
              </div>
              <div className="testi_box_right">
                <div className="testi-right_descrip">
                  {" "}
                  <h2>{item.descrip}</h2>
                  <p className="std_name">{item.name}</p>
                  <p>
                    {item.rank} | {item.state}
                  </p>
                  {/* <div>
                    <img
                      src={iconupper}
                      alt="iconupper"
                      className="icon_upper"
                    />
                    <img
                      src={iconlower}
                      alt="iconlower"
                      className="icon_lower"
                    />
                  </div> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Testimonials;

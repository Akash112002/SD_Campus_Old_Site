import React from "react";
import "./Vacancy.css";

const Vacancy = () => {
  const data = [
    { post: "Non-Teaching", vacancy: "2354" },
    { post: "Post Graduate Teachers (PGT)", vacancy: "1455" },
    { post: "Assistant Teacher (Nursery)", vacancy: "567" },
    { post: "Section Officer (Horticulture)", vacancy: "2354" },
    { post: "Multi Tasking Staff (MTS)", vacancy: "1455" },
    { post: "Trained Graduate Teacher", vacancy: "567" },
    { post: "Drawing Teacher", vacancy: "2354" },
    { post: "Pharmacist, Nursing Officer, Cook & Other", vacancy: "1455" },
    {
      post: "Senior Personal Assistant (SPA), Personal Assistant (PA), Junior Judicial Assistant (JJA)",
      vacancy: "567",
    },
    { post: "Total", vacancy: "Doe" },
  ];
  return (
    <>
      <div className="vacancy_wrapper">
        <div className="vacancy_container">
          <h1>
            DSSSB Vacancy{" "}
            <span style={{ color: "rgba(228, 110, 48, 1)" }}>2024</span>
          </h1>

          <div className="vacancy-table">
            <table className="vacancy-table-container">
              <thead>
                <tr>
                  <th>Post</th>
                  <th>Vacancies</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item, index) => (
                  <tr key={index}>
                    <td>{item.post}</td>
                    <td>{item.vacancy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Vacancy;

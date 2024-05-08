import React from "react";
import "./DelhiPolice_Syllabus.css";

const DelhiPolice_Syllabus = () => {
  const data = [
    {
      awareness: "Inventions",
      name: "John",
      email: "john@example.com",
      adaptive: "Time And Distance",
    },
    {
      awareness: "Famous Places in India",
      name: "Jane",
      email: "jane@example.com",
      adaptive: "Time And Distance",
    },
    {
      awareness: "Technology",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
    },
    {
      awareness: "Important Days and Years",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
    },
    {
      awareness: "Indian Politics",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
    },
    {
      awareness: "Honours and Awards",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
    },
    {
      awareness: "General Science",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
    },
    {
      awareness: "Sports",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
    },
    {
      awareness: "Indian Economy",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
    },
    {
      awareness: "Indian Geography",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
    },
    {
      awareness: "Books and Authors",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
    },
    {
      awareness: "General Knowledge",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
    },
    {
      awareness: "Physics",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
    },
    {
      awareness: "Famous Personalities",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
    },
  ];
  return (
    <>
      <div className="syllabus_wrapper">
        <div className="syllabus_container">
          <h1>
            Delhi Police Constable{" "}
            <span style={{ color: "rgba(228, 110, 48, 1)" }}>
              Syllabus 2024
            </span>
          </h1>

          <div className="syllabus_table">
            <div className="patter-table">
              <div className="syllabus_upper">
                <h2>Delhi Police Constable Syllabus</h2>
                <p>View Full Syllabus</p>
              </div>
              <table className="custom-table syllabus-table">
                <thead>
                  <tr>
                    <th>General Awareness</th>
                    <th>Reasoning Ability</th>
                    <th>Computer Knowledge</th>
                    <th>Quantitative Aptitude</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((item, index) => (
                    <tr key={index}>
                      <td>{item.awareness}</td>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.adaptive}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DelhiPolice_Syllabus;

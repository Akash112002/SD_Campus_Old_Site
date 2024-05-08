import React from "react";
import "./Tests.css";

const Tests = () => {
  const data = [
    {
      parameter: "Inventions",
      name: "John",
      email: "john@example.com",
      adaptive: "Time And Distance",
      name: "John",
    },
    {
      parameter: "Famous Places in India",

      email: "jane@example.com",
    },
    {
      parameter: "Technology",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
      name: "John",
    },
    {
      parameter: "Important Days and Years",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
      name: "John",
    },
    {
      parameter: "Indian Politics",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
      name: "John",
    },
    {
      parameter: "Honours and Awards",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
      name: "John",
    },
    {
      parameter: "General Science",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
      name: "John",
    },
    {
      parameter: "Sports",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
      name: "John",
    },
    {
      parameter: "Indian Economy",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
      name: "John",
    },
    {
      parameter: "Indian Geography",
      name: "Doe",
      email: "doe@example.com",
      adaptive: "Time And Distance",
      name: "John",
    },
  ];
  return (
    <>
      <div className="tests_wrapper">
        <div className="tests_container">
          <h1>
            Physical Endurance &
            <span style={{ color: "rgba(228, 110, 48, 1)" }}>
              Measurement Qualifying Tests(PE&MT)
            </span>
          </h1>

          <div className="tests_table">
            <div className="patter-table">
              <div className="tests_upper">
                <h2>
                  Physical Endurance & Measurement Qualifying Tests(PE&MT)
                </h2>
              </div>
              <table className="custom-table tests-table">
                <thead>
                  <tr>
                    <th>Parameter</th>
                    <th>Male Candidates (General)</th>
                    <th>Male Candidates (Special Categories)</th>
                    <th>Quantitative Aptitude</th>
                    <th>Female Candidates (Special Categories)</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((item, index) => (
                    <tr key={index}>
                      <td>{item.parameter}</td>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.adaptive}</td>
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

export default Tests;

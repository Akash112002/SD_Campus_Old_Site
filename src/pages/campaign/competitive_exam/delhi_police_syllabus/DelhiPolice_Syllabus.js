import React from "react";
import "./DelhiPolice_Syllabus.css";

const DelhiPolice_Syllabus = () => {
  const data = [
    { id: "Paper-1", name: "John", email: "john@example.com" },
    { id: "Paper-2", name: "Jane", email: "jane@example.com" },
    { id: "Paper-3", name: "Doe", email: "doe@example.com" },
  ];
  return (
    <>
      <div className="syllabus_wrapper">
        <div className="syllabus_container">
          <h1>Delhi Police Constable Syllabus 2024</h1>

          <div className="syllabus_table">
            <div className="patter-table">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Paper</th>
                    <th>Description</th>
                    <th>Question</th>
                    <th>Marks per Questions</th>
                    <th>Total Marks</th>
                    <th>Duration</th>
                    <th>Minimum Passing Marks</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((item, index) => (
                    <tr key={index}>
                      <td>{item.id}</td>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.email}</td>
                      <td>{item.email}</td>
                      <td>{item.email}</td>
                      <td>{item.email}</td>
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

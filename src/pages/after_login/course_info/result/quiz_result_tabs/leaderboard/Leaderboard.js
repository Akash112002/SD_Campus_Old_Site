import React from "react";
import "./Leaderboard.css";
import leaderboardImg from "../../../../../../assets/leaderboard.png";

const Leaderboard = () => {
  const result = [
    {
      rank: "1st",
      name: "vishal",
      score: 35,
    },
    {
      rank: "1st",
      name: "vishal",
      score: 35,
    },
    {
      rank: "1st",
      name: "vishal",
      score: 35,
    },
    {
      rank: "1st",
      name: "vishal",
      score: 35,
    },
    {
      rank: "1st",
      name: "vishal",
      score: 35,
    },
    {
      rank: "1st",
      name: "vishal",
      score: 35,
    },
    {
      rank: "1st",
      name: "vishal",
      score: 35,
    },
    {
      rank: "1st",
      name: "vishal",
      score: 35,
    },
    {
      rank: "1st",
      name: "vishal",
      score: 35,
    },
  ];
  return (
    <>
      <div className="leader_board_wrapper">
        <div className="leader_board_container">
          <div className="board_upper">
            <img src={leaderboardImg} alt="" />
            <h1>GS Current Affair Quiz</h1>
          </div>
          <div className="board_lower">
            <div className="board_lower_result">
              <table>
                <tr className="header-row">
                  {" "}
                  <th>Rank's</th>
                  <th>Name</th>
                  <th>Score</th>
                </tr>
                {result.map((item, index) => (
                  <tr key={index} className="result_data">
                    <td>{item.rank}</td>
                    <td>{item.name}</td>
                    <td>{item.score}</td>
                  </tr>
                ))}
                <p style={{ border: "1px solid #efefef" }}></p>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Leaderboard;

import React, { useContext } from "react";
import { CircularProgress } from "@mui/material";
import { CoursesData } from "../../context/courses/Courses";

const Loader = () => {
  const { loading } = useContext(CoursesData);
  return (
    <>
      {loading && (
        <div
          style={{
            position: "absolute",
            width: "100%",
            // background: "rgba(236,236,236,0.5)",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CircularProgress color="secondary" />
        </div>
      )}
    </>
  );
};

export default Loader;

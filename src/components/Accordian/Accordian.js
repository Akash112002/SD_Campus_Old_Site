import React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import "./Accordian.css";

const Accordian = () => {
  const ques_and_ans = [
    {
      question: "What is the best way to get started with coding?",
      answer: `Start by learning the basics of programming. There are many resources available online such as Codecademy`,
    },
    {
      question: "What is the best way to get started with coding?",
      answer: `Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis, lectus magna fringilla urna, porttitor Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis, lectus magna fringilla urna, porttitor. Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis, lectus magna fringilla urna, porttitor Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis, lectus magna fringilla urna, porttitor. Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis, lectus magna fringilla urna, porttitor Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis, lectus magna fringilla urna, porttitor`,
    },
    {
      question: "What is the best way to get started with coding?",
      answer: `Start by learning the basics of programming. There are many resources available online such as Codecademy`,
    },
    {
      question: "What is the best way to get started with coding?",
      answer: `Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis, lectus magna fringilla urna, porttitor Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis, lectus magna fringilla urna, porttitor. Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis, lectus magna fringilla urna, porttitor Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis, lectus magna fringilla urna, porttitor. Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis, lectus magna fringilla urna, porttitor Lorem ipsum dolor sit amet`,
    },
    {
      question: "What is the best way to get started with coding?",
      answer: `Start by learning the basics of programming. There are many resources available online such as Codecademy`,
    },
  ];

  return (
    <>
      {ques_and_ans.map((items, index) => (
        <Accordion key={index}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1a-content"
            id="panel1a-header"
            style={{ height: "60px" }}
          >
            <h3 style={{ fontWeight: "600" }} className="accordian_ques">
              {items.question}
            </h3>
          </AccordionSummary>
          <AccordionDetails>
            <p style={{ fontWeight: "500" }} className="accordian_ans">
              {items.answer}
            </p>
          </AccordionDetails>
        </Accordion>
      ))}
    </>
  );
};

export default Accordian;

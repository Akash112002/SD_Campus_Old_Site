import * as React from "react";
import "./MultipleTabs.css";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Info from "../course_info/info/Info";
import Subjects from "../course_info/subjects/Subjects";
import Quizzes from "../course_info/quizzes/Quizzes";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function MultipleTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <div>
        <Box sx={{ bgcolor: "#f5e6fe", width: "100%" }}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs
              value={value}
              onChange={handleChange}
              aria-label="basic tabs example"
              indicatorColor="secondary"
              textColor="secondary"
              variant="scrollable"
              scrollButtons="auto"
            >
              <Tab label="Info" {...a11yProps(0)} />
              <Tab label="Subjects" {...a11yProps(1)} />
              <Tab label="Quizzes" {...a11yProps(2)} />
              <Tab label="Notes" {...a11yProps(3)} />
              <Tab label="DPP" {...a11yProps(4)} />
              <Tab label="Announcements" {...a11yProps(5)} />
            </Tabs>
          </Box>
        </Box>
      </div>

      <div>
        <CustomTabPanel value={value} index={0} style={{ width: "100%" }}>
          <Info />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <Subjects />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          <Quizzes />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={3}>
          NOTES
        </CustomTabPanel>
        <CustomTabPanel value={value} index={4}>
          DPP
        </CustomTabPanel>
        <CustomTabPanel value={value} index={5}>
          ANNOUNCMENTS
        </CustomTabPanel>
      </div>
    </>
  );
}

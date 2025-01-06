import * as React from "react";
import PropTypes from "prop-types";
import "./OurResult.css";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import MainResultPage from "./MainResultPage";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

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
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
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

export default function ResultTabs() {
  const [value, setValue] = React.useState(0);

  const [age, setAge] = React.useState("");

  const handleChange2 = (event) => {
    setAge(event.target.value);
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <div className="result-tab-main">
          <div className="result-tab-upper">
            <h1>Our Results</h1>
            {/* <Box sx={{ minWidth: 120 }}>
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Results</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={age}
                  label="Results"
                  onChange={handleChange2}
                >
                  <MenuItem value={10}>Sainik School</MenuItem>
                  <MenuItem value={20}>UP Police</MenuItem>
                  <MenuItem value={30}>JNV School</MenuItem>
                  <MenuItem value={30}>JNV School</MenuItem>
                  <MenuItem value={30}>JNV School</MenuItem>
                </Select>
              </FormControl>
            </Box> */}
          </div>{" "}
          <div className="result-tab-lower">
            {" "}
            <Tabs
              value={value}
              onChange={handleChange}
              aria-label="basic tabs example"
              textColor="secondary"
              indicatorColor="secondary"
              centered
              style={{ position: "sticky", borderBottom: "none" }}
              variant="scrollable"
              scrollButtons
              allowScrollButtonsMobile
              className="result-tab-container"
            >
              <Tab label="Sainik School" {...a11yProps(0)} />
              <Tab label="UP Police" {...a11yProps(1)} />
              <Tab label="JNV School" {...a11yProps(2)} />
              <Tab label="Delhi Police" {...a11yProps(3)} />
              <Tab label="UPTET" {...a11yProps(4)} />
              <Tab label="Haryana Bharti" {...a11yProps(5)} />
            </Tabs>
          </div>{" "}
        </div>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <MainResultPage />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <MainResultPage />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <MainResultPage />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <MainResultPage />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={4}>
        <MainResultPage />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={5}>
        <MainResultPage />
      </CustomTabPanel>
    </Box>
  );
}

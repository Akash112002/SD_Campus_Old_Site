import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import Info from "./Info";
import Validity from "./Validity";
import StudyMaterials from "./StudyMaterials";
import DemoVideos from "./DemoVideos";
import Educators from "./Educators";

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

export default function CourseDetailsTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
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
          <Tab label="Validity" {...a11yProps(1)} />
          <Tab label="Study Material" {...a11yProps(2)} />
          <Tab label="Demo Videos" {...a11yProps(3)} />
          <Tab label="Top Educators" {...a11yProps(4)} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <Info />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Validity />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <StudyMaterials />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <DemoVideos />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={4}>
        <Educators />
      </CustomTabPanel>
    </Box>
  );
}

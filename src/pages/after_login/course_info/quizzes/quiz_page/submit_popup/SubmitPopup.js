import * as React from "react";
import PropTypes from "prop-types";
import "./SubmitPopup.css";
import Dialog from "@mui/material/Dialog";
import { NavLink } from "react-router-dom";

const emails = ["username@gmail.com", "user02@gmail.com"];

function SimpleDialog(props) {
  const { onClose, selectedValue, open } = props;

  const handleClose = () => {
    onClose(selectedValue);
  };

  return (
    <Dialog onClose={handleClose} open={open}>
      <div className="submit_box">
        <h2 className="submit_title">Are you sure to submit the Quiz?</h2>
        <p style={{ border: "1px solid #efefef" }}></p>
        <div className="submit_box_mid">
          <div>
            <p className="number_circle total">20</p>
            <p className="total_text">Total</p>
          </div>
          <div>
            {" "}
            <p className="number_circle attempt">10</p>
            <p className="attempt_text">Attempted</p>
          </div>
          <div>
            {" "}
            <p className="number_circle skip">5</p>
            <p className="skip_text">Skipped</p>
          </div>
        </div>

        <p style={{ border: "1px solid #efefef" }}></p>

        <div className="submit_box_lower">
          <p>No</p>
          <NavLink to="/after-submit">
            <p className="yes">Yes</p>
          </NavLink>
        </div>
      </div>
    </Dialog>
  );
}

SimpleDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  selectedValue: PropTypes.string.isRequired,
};

export default function SubmitPopup() {
  const [open, setOpen] = React.useState(false);
  const [selectedValue, setSelectedValue] = React.useState(emails[1]);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = (value) => {
    setOpen(false);
    setSelectedValue(value);
  };

  return (
    <div>
      <div className="quiz_suibmit_btn" onClick={handleClickOpen}>
        <button>Submit</button>
      </div>
      <SimpleDialog
        selectedValue={selectedValue}
        open={open}
        onClose={handleClose}
      />
    </div>
  );
}

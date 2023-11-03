import React from "react";
import "./CheckoutPopup.css";
import PropTypes from "prop-types";
import DialogTitle from "@mui/material/DialogTitle";
import Dialog from "@mui/material/Dialog";
import StepperBox from "../../components/Steeper/StepperBox";

const emails = ["username@gmail.com", "user02@gmail.com"];

function SimpleDialog(props) {
  const { onClose, selectedValue, open } = props;

  const handleClose = () => {
    onClose(selectedValue);
  };

  const handleListItemClick = (value) => {
    onClose(value);
  };

  return (
    <Dialog onClose={handleClose} open={open} className="checkout_wrapper">
      <h2
        style={{
          textAlign: "center",
          fontWeight: "700",

          fontSize: "18px",
          borderBottom: "2px solid  #eee",
          padding: "15px",
        }}
      >
        Checkout
      </h2>
      <div className="popup_wrapper">
        <StepperBox />
      </div>
    </Dialog>
  );
}

SimpleDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  selectedValue: PropTypes.string.isRequired,
};

const CheckoutPopup = () => {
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
    <>
      <div className="checkout_wrapper">
        <button
          variant="outlined"
          onClick={handleClickOpen}
          className="buy_now"
        >
          Buy Now
        </button>
        <SimpleDialog
          selectedValue={selectedValue}
          open={open}
          onClose={handleClose}
        />
      </div>
    </>
  );
};

export default CheckoutPopup;

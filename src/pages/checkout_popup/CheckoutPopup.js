import React, { useContext, useEffect } from "react";
import "./CheckoutPopup.css";
import PropTypes from "prop-types";
import Dialog from "@mui/material/Dialog";
import StepperBox from "../../components/Steeper/StepperBox";
import CloseIcon from "@mui/icons-material/Close";
import { CoursesData } from "../../context/courses/Courses";

const emails = ["username@gmail.com", "user02@gmail.com"];

function SimpleDialog(props) {
  const { onClose, selectedValue, open } = props;

  const handleClose = () => {
    onClose(selectedValue);
  };

  const onClickClose = () => {
    onClose(selectedValue);
  };

  return (
    <Dialog onClose={handleClose} open={open} className="checkout_wrapper">
      <div className="dialogbox_header">
        <h2 className="checkout_title">Checkout</h2>
        <CloseIcon onClick={onClickClose} className="close_btn" />
      </div>

      <div className="popup_wrapper">
        <StepperBox coupon={props?.coupon} course={props?.course} />
      </div>
    </Dialog>
  );
}

SimpleDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  selectedValue: PropTypes.string.isRequired,
};

const CheckoutPopup = ({ course }) => {
  const [open, setOpen] = React.useState(false);
  const [selectedValue, setSelectedValue] = React.useState(emails[1]);
  // console.log('line45', course)
  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = (value) => {
    setOpen(false);
    setSelectedValue(value);
  };


  const { getCoupons, coupon } = useContext(CoursesData)

  useEffect(() => {
    getCoupons()

  }, [])
  // console.log(coupon)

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
          course={course}
          coupon={coupon}
        />
      </div>
    </>
  );
};

export default CheckoutPopup;

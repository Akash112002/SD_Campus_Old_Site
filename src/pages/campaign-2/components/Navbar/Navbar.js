import React, { useEffect, useState } from "react";
import "./Navbar.css";
import logo from "../../../../assets/logo.png";
import Wrapper from "../../../../components/Wrapper/Wrapper";
import { MdOutlineSupportAgent } from "react-icons/md";

const Navbar = () => {
  // for sticky navbar ------------ ///

  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;

      if (offset > 50) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <div>
        <div
          className={isSticky ? "sticky" : "nav_wrapper navnew"}
          style={{ background: "#fff" }}
        >
          <Wrapper>
            <nav>
              <div className="nav_left_side">
                <img src={logo} alt="logo"></img>
              </div>

              <div className="nav_right_side">
                <div className="right-container">
                  <div className="talk-to-expert">
                    <span className="support-icon-wrapper">
                      {" "}
                      <MdOutlineSupportAgent className="support-icon" />
                    </span>

                    <p>
                      {" "}
                      <span
                        style={{
                          color: "var(--campPrimary)",
                          fontWeight: "600",
                          fontSize: "13px",
                        }}
                      >
                        Talk To Expert
                      </span>{" "}
                      <span>+91 74283 94524</span>
                    </p>
                  </div>

                  <button className="login-btn">Login</button>
                </div>
              </div>
            </nav>
          </Wrapper>
        </div>
      </div>
    </>
  );
};

export default Navbar;

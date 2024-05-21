import React, { useContext, useEffect, useState } from "react";
// import "./CoursesDescription.css";
import { BsArrowRight } from "react-icons/bs";
import toast, { Toaster } from "react-hot-toast";
import { CoursesData } from "../../../../context/courses/Courses";

const Counselling = ({ course, from, setOpen }) => {


    const strippedString = course?.description.replace(/(<([^>]+)>)/gi, "");
    const { postCTA, getAllCategory, category } = useContext(CoursesData);

    useEffect(() => {
        getAllCategory();
    }, []);

    useEffect(() => {
        setUserDetails((prev) => ({
            ...prev,
            utm_campaign: course?.batchName || "direct_search",
            utm_source: course?.batchName || "sdcampus_website",
            utm_medium: "sdcampus_website",
        }));
    }, []);

    const [userDetails, setUserDetails] = useState({
        fullName: "",
        phoneNumber: "",
        msg: "",
        category: "",
        utm_campaign: "",
        class: '',
        utm_source: "",
        utm_medium: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUserDetails((prev) => ({ ...prev, [name]: value }));
    };

    const sendCTA = () => {

        const {
            fullName,
            phoneNumber,
            msg,
            category,

            utm_campaign,
            utm_source,
            utm_medium,
        } = userDetails;
        // console.log("UU", userDetails, course,)
        if (
            fullName.trim() !== "" &&
            phoneNumber.trim() !== "" &&
            msg.trim() !== "" &&


            utm_campaign.trim() !== "" &&
            utm_medium.trim() !== "" &&
            utm_source.trim() !== ""
        ) {
            if (from == 'home-page' || from == 'campaign') {
                localStorage.setItem('counsellingFormSubmitted', true);
                setOpen(false)
            }

            postCTA(userDetails);
            setUserDetails({
                fullName: "",
                phoneNumber: "",
                msg: "",
                category: "",
                class: '',
                utm_campaign: "direct",
                utm_source: "sdcampus_website",
                utm_medium: "sdcampus_website",
            });
        } else {
            toast.error("Fill all the required details");
        }
    };

    const classData = [
        { id: 1, name: "Sainik School" },
        { id: 2, name: 'JNV School' },
        { id: 3, name: 'RMC' },
        { id: 4, name: 'RIMC' }
    ]

    return (<>
        <div className="free_counselling">
            <div className="free_counselling_box" style={{ backgroundColor: from == 'campaign' ? 'rgba(10, 75, 122, 1)' : '' }}>
                <div className="free_counselling_up">
                    <h2>Get Free Counselling</h2>
                    <p>
                        Please fill up the below form and we will contact you in
                        next 24 hours!
                    </p>
                </div>
                <p style={{ border: "1px solid #efefef" }}></p>
                <div className="free_counselling_down">
                    <input
                        placeholder="Enter Full Name Here*"
                        value={userDetails.fullName}
                        name="fullName"
                        onChange={handleChange}
                    />
                    <input
                        placeholder="Enter Your Mobile No.*"
                        type="number"
                        value={userDetails.phoneNumber}
                        name="phoneNumber"
                        onChange={handleChange}
                    />

                    {from == 'campaign' && (
                        <select
                            id="selectBox"
                            name="class"
                            className="custom_select"
                            value={userDetails.class}
                            onChange={handleChange}
                        >
                            <option value="">Select Exams</option>
                            {classData?.map((item) => (
                                <option key={item.id} value={item.id}>
                                    {item.name}
                                </option>
                            ))}
                        </select>
                    )}
                    {from !== 'campaign' && category && category.data.length > 0 && (
                        <select
                            id="selectBox"
                            name="category"
                            className="custom_select"
                            value={userDetails.category}
                            onChange={handleChange}
                        >
                            <option value="">Select Category</option>
                            {category.data.map((item) => (
                                <option key={item.id} value={item.id}>
                                    {item.name}
                                </option>
                            ))}
                        </select>
                    )}
                    {/* <div className="custom-arrow "></div>t */}
                    <input
                        placeholder="Tell Us what you Need..."
                        name="msg"
                        className="input_description"
                        value={userDetails.msg}
                        onChange={handleChange}
                    />
                </div>
                {/* <button className="try_free_classes" onClick={sendCTA}>Try Free Classes <BsArrowRight /></button> */}
                <p className="try_free_classes" style={{ fontSize: (from == 'home-page' || from == 'campaign') ? '1.5rem' : '', color: from == 'campaign' ? 'rgba(10, 75, 122, 1)' : '' }} onClick={sendCTA}>
                    {from == 'home-page' ? 'Talk to Counsellor ' : 'Book free Demo'} <BsArrowRight />
                </p>
            </div>
        </div>
    </>)
}

export default Counselling
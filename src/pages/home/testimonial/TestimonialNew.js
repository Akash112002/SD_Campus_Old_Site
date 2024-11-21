import React, { useContext, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination, EffectCoverflow } from "swiper";
import { Navigation, Pagination, Autoplay, EffectCoverflow } from 'swiper/modules';
// import Swiper and modules styles
import 'swiper/css';
import 'swiper/css/navigation';

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import "./TestimonialNew.css"; // Create this file for the provided CSS
import { CoursesData } from "../../../context/courses/Courses";

const testimonialData = [
    {
        photo: "https://img.freepik.com/free-photo/woman-with-long-hair-yellow-hoodie-with-word-music-it_1340-39068.jpg",
        studentName: "Simonette Lindermann",
        exam: 'exam',
        message:
            "Mind-blowing discovery! changed my routine. Essential for everyone. A vise advice to all interested. Can't imagine without it!",
    },
    {
        photo: "https://img.freepik.com/free-photo/close-up-portrait-young-bearded-man-white-shirt-jacket-posing-camera-with-broad-smile-isolated-gray_171337-629.jpg",
        studentName: "Merilee Beal",
        exam: 'exam',
        message:
            "Unbelievable gem! Altered my life. A must-have now. Wholeheartedly advise it to everyone. An absolute game-changer",
    },
    {
        photo: "https://img.freepik.com/free-photo/handsome-african-guy-with-stylish-haircut-taking-photo-digital-camera_171337-1345.jpg",
        studentName: "Suzi Lankester",
        exam: 'exam',
        message:
            "Phenomenal addition! Completely transformed my days. Can't go without it. Strongly endorse for all. A game-changer for sure!",
    },
    {
        photo: "https://img.freepik.com/free-photo/pretty-smiling-joyfully-female-with-fair-hair-dressed-casually-looking-with-satisfaction_176420-15187.jpg",
        studentName: "Gaston Cunnow",
        exam: 'exam',
        message: "Amazing product! It changed my life. Can't live without it now. Highly recommended to everyone!",
    },
    {
        photo: "https://img.freepik.com/free-photo/portrait-white-man-isolated_53876-40306.jpg",
        studentName: "Marys Lobb",
        exam: 'exam',
        message:
            "Life-altering find! Indispensable now. Enthusiastically suggest to all. A game-changer for everyone!",
    },
];

const TestimonialNew = () => {



    //Context
    const { getAllTestimonal, testimonial } = useContext(CoursesData);

    useEffect(() => {
        getAllTestimonal();
    }, []);



    useEffect(() => {
        const handleResize = () => {
            const swiper = document.querySelector(".swiper").swiper;
            if (window.innerWidth < 501) swiper.params.slidesPerView = 1;
            if (window.innerWidth > 501 && window.innerWidth < 724) swiper.params.slidesPerView = 2;
            if (window.innerWidth > 724) swiper.params.slidesPerView = 2.3;
            swiper.update();
        };

        window.addEventListener("resize", handleResize);
        handleResize();

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <>
            <div className="testimonial_wrapper" data-aos="fade-up">
                {/* {testimonial?.data?.length > 0 && ( */}
                {testimonialData?.length > 0 && (
                    <h1 data-aos="fade-up" className="testi-h1">
                        What Our Students <span>Say?</span>
                    </h1>
                )}
                <div id="carouselContainer" className="swiper-container">
                    <Swiper
                        grabCursor={true}
                        centeredSlides={true}
                        slidesPerView={2.3}
                        loop={true}
                        spaceBetween={30}
                        effect={"coverflow"}
                        autoplay={{ delay: 500 }}
                        coverflowEffect={{
                            rotate: 0,
                            depth: 800,
                            slideShadows: true,
                        }}
                        pagination={{ clickable: true }}
                        modules={[Autoplay, Pagination, EffectCoverflow]}
                    >
                        {/* {testimonial?.data?.map((item, index) => ( */}
                        {testimonialData?.map((item, index) => (
                            <SwiperSlide key={index}>
                                <div className="swiper-slide">
                                    <div className="ImgHolder">
                                        <img src={item?.photo} alt={item?.studentName} />
                                    </div>
                                    <div className="ContentHolder">
                                        <h3>{item?.studentName}</h3>
                                        <p>{item?.message}</p>
                                    </div>
                                    <p className="bio">
                                        {/* {item?.rank}- */}
                                        {item?.exam}
                                    </p>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </>
    );
};

export default TestimonialNew;

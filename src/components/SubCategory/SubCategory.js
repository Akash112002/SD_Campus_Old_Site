import React, { useEffect, useState } from 'react'
import './SubCategory.css'
import { Title } from 'react-head'


const SubCategory = () => {

    //active index
    const [index, setIndex] = useState(0)

    //dummy data
    const subCategorylist = [
        {
            index: 0,
            title: 'All'
        },
        {
            index: 1,
            title: 'Category 1'
        },
        {
            index: 2,
            title: 'Category 1'
        },
        {
            index: 3,
            title: 'Category 1'
        },
        {
            index: 4,
            title: 'Category 1'
        },

    ]


    //fixed logic
    const [isFixed, setIsFixed] = useState(false);

    // console.log(isAddToCart?.isAddToCart)
    useEffect(() => {
        // setButtonText(isAddToCart?.isAddToCart ? 'Go To Bag' : 'Add To Cart')
        const handleScroll = () => {
            const scrollPosition = window.scrollY;
            const threshold = 350;

            setIsFixed(scrollPosition > threshold);
        };
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);
    return (<>
        {subCategorylist?.length > 0 && <div className={`sub_cat_parent ${isFixed ? 'sub_cat_fixed' : ''}`}>

            {subCategorylist?.map((item, idx) => {
                return (
                    <div className={index == idx ? 'active_sub_cat' : ''} onClick={() => {
                        setIndex(idx)
                    }}>{item?.title}</div>
                )
            })}



        </div>}
    </>
    )
}

export default SubCategory
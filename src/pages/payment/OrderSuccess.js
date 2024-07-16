import { Typography } from '@mui/material'
import React, { useEffect } from 'react'
import success from '../../data/success.png'
import { useNavigate } from 'react-router-dom'

const OrderSuccess = () => {
    const navigate = useNavigate()
    useEffect(() => {
        setTimeout(() => { navigate('/learning') }, 2000)
    }, [])



    // let cart = JSON.parse(localStorage.getItem('cart'))

    // useEffect(() => {

    //     pushToDataLayer({
    //         ecommerce: null,  // Clear the previous ecommerce object.
    //     });
    //     pushToDataLayer({
    //         event: "purchase",
    //         ecommerce: {
    //             transaction_id: orderid,
    //             value: cart?.amount,
    //             // tax: 3.60,
    //             shipping: parseInt(cart?.shippingCharges),
    //             currency: "INR",
    //             coupon: cart?.coupon,
    //             items: cart?.cart?.map((item) => {
    //                 return {
    //                     item_id: item.id,
    //                     item_name: item.title,
    //                     affiliation: item.category.title,
    //                     coupon: "",
    //                     discount: parseInt(item.regularPrice) - parseInt(item.salePrice),
    //                     index: 0,
    //                     item_category: item.categories[0] ? item.categories[0]?.title : '',
    //                     item_category2: item.categories[1] ? item.categories[1]?.title : '',
    //                     item_category3: item.categories[2] ? item.categories[2]?.title : '',
    //                     item_category4: item.categories[3] ? item.categories[3]?.title : '',
    //                     item_category5: item.categories[4] ? item.categories[4]?.title : '',
    //                     item_brand: "Book",
    //                     price: parseInt(item.salePrice),
    //                     quantity: 1
    //                 }
    //             })
    //         }
    //     });
    // }, [])
    return (
        <div style={{ width: '100%', height: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <img src={success} alt='failed' style={{ height: '100px', width: '100px' }} />
            <Typography variant='h5' color='green'>Payment Success</Typography>
            <Typography variant='h7' color='blue'>Redirecting....</Typography>
        </div>
    )
}

export default OrderSuccess
import React from 'react'
import Doubt from '../../course_info/doubt/Community'
import { useParams } from 'react-router-dom'

const PrePurchaseCommunity = ({ course }) => {

    const { batchSlug } = useParams()
    return (
        <div><Doubt
            prePurchase={true}
            batchSlug={batchSlug}
            batchId={course?.data?.id}
        /></div>
    )
}

export default PrePurchaseCommunity
import React from 'react'
import Quizzes from '../../course_info/quizzes/Quizzes'

const BeforePurchaseQuiz = ({ course }) => {
    // console.log('Course', course)
    return (
        <div>
            <Quizzes batchId={course?.data?.id} prePurchase={true} />
        </div>
    )
}

export default BeforePurchaseQuiz
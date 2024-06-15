import React, { useContext, useEffect, useState } from "react";

import NavBar from "../../../../NavBar/NavBar";
import SideBar from "../../../../../../components/Sidebar/SideBar";
import { CoursesData } from "../../../../../../context/courses/Courses";
import { FaArrowLeftLong } from "react-icons/fa6";
import { IoShareSocialOutline } from "react-icons/io5";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { HiOutlineViewGrid } from "react-icons/hi";
import { IoDocumentTextOutline } from "react-icons/io5";
import { IoMdArrowDropdown, IoMdArrowDropup, IoMdArrowUp } from "react-icons/io";
import { IoBulbOutline } from "react-icons/io5";
import { unstable_useViewTransitionState, useNavigate, useParams } from "react-router-dom";
import { CircularProgress } from "@mui/material";
import PDFViewer from "./Pdf/PDFViewer";
import sample from '../../../../../../Sample_Document.pdf'

const EbookPdf = () => {



    //context
    const { getTopic, ebookTopic } = useContext(CoursesData)


    //ebook id from params
    const { ebookId, topicId } = useParams()


    //states
    const [loading, setLoading] = useState(true)


    //api call
    useEffect(() => {

        if (ebookId && topicId) {
            getTopic({ topicId: topicId, ebookId: ebookId })
        }


    }, [ebookId, topicId])


    //loading
    useEffect(() => {

        if (ebookTopic) {
            setLoading(false)
        }


    }, [ebookTopic])


    console.log(ebookTopic)

    const { isSidebarExpanded } = useContext(CoursesData);

    const [document, setDocument] = useState(sample);
    //navigation
    const navigate = useNavigate()

    return (
        <>
            <NavBar />
            <div>
                <SideBar />
                {loading ? <div style={{ width: '100%', height: '60vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}><CircularProgress /></div> :
                    <div
                        className={
                            isSidebarExpanded
                                ? "after-login-mid open-sidebar"
                                : "after-login-mid closed-sidebar"
                        }
                        style={{ marginLeft: isSidebarExpanded ? "270px" : "100px" }}
                    >
                        {" "}
                        {/* hello */}
                        <PDFViewer document={sample} />
                    </div>}
            </div>
        </>
    );
};

export default EbookPdf;

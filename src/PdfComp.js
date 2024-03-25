// import { useEffect, useRef, useState } from "react";
// // import { Document, Page } from "react-pdf";
// // import pdf from "./1.pdf";
// import { saveAs } from 'file-saver';
// import './PdfComp.css'
// // import 'react-pdf/dist/esm/Page/AnnotationLayer.css';

// function PdfComp({ pdfUrl }) {
//     const [numPages, setNumPages] = useState(null);
//     const [pageNumber, setPageNumber] = useState(1);
//     const containerRef = useRef(null);

//     const onDocumentLoadSuccess = ({ numPages }) => {
//         setNumPages(numPages);
//     };

//     const onDownload = () => {
//         saveAs(pdfUrl, 'document.pdf');
//     };

//     const handleScroll = () => {
//         if (containerRef.current) {
//             const currentPage = Math.floor(
//                 (containerRef.current.scrollTop / containerRef.current.scrollHeight) * numPages
//             ) + 1;
//             setPageNumber(currentPage);
//         }
//     };

//     const goToPage = (newPage) => {
//         if (newPage >= 1 && newPage <= numPages) {
//             setPageNumber(newPage);
//             containerRef.current.scrollTop = ((newPage - 1) / numPages) * containerRef.current.scrollHeight;
//         }
//     };

//     useEffect(() => {
//         if (containerRef.current) {
//             containerRef.current.addEventListener('scroll', handleScroll);
//             return () => {
//                 containerRef.current.removeEventListener('scroll', handleScroll);
//             };
//         }
//     }, [numPages]);

//     return (
//         <div className="pdf-viewer-container">
//             <div className="pdf-viewer-controls">
//                 <button onClick={() => goToPage(pageNumber - 1)} disabled={pageNumber <= 1}>
//                     Previous
//                 </button>
//                 <span className="page-info">
//                     Page {pageNumber} of {numPages}
//                 </span>
//                 <button onClick={() => goToPage(pageNumber + 1)} disabled={pageNumber >= numPages}>
//                     Next
//                 </button>
//             </div>
//             <div
//                 className="pdf-viewer-pages"
//                 ref={containerRef}
//             >
//                 <Document file={pdfUrl} onLoadSuccess={onDocumentLoadSuccess} loading={<p>Wait File Is Loading</p>}>
//                     {Array.from(new Array(numPages), (el, index) => (
//                         <Page key={`page_${index + 1}`} pageNumber={index + 1} />
//                     ))}
//                 </Document>
//             </div>
//             <div className="pdf-viewer-actions">
//                 <button onClick={onDownload}>Download PDF</button>
//             </div>
//         </div>
//     );
// }
// export default PdfComp;

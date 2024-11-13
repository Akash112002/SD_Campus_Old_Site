import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { IoClose } from 'react-icons/io5';
import { Divider } from '@mui/material';

import './DoubtPrivacyPolicy.css'
const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    // p: 4,
};


const DoubtPrivacyPolicy = ({ doubtPrivacyPolicy, setDoubtPrivacyPolicy }) => {



    console.log(doubtPrivacyPolicy)
    const handleOpen = () => setDoubtPrivacyPolicy(true);
    const handleClose = () => setDoubtPrivacyPolicy(false);
    // const [open, setOpen] = useState(false)
    // const handleOpen = () => setOpen(true);
    // const handleClose = () => {
    //     setOpen(false)
    // };
    return (
        <div>

            <Modal
                open={doubtPrivacyPolicy}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <div className="ask-modal-header">
                        <h1>CHAT POLICY </h1>
                        <IoClose className="doubt-icon" onClick={handleClose} />
                    </div>
                    <Divider />
                    <div className='doubt-privacy-policy-content'>
                        <p>Privacy Policy</p>
                        Last updated: May 2, 2024
                        This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.
                        We use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.
                        Interpretation and Definitions
                        Interpretation
                        The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
                        Definitions
                        For the purposes of this Privacy Policy:
                        Account means a unique account created for You to access our Service or parts of our Service.
                        Affiliate means an entity that controls, is controlled by or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.
                        Application refers to SD Campus, the software program provided by the Company.
                        Company (referred to as either "the Company", "We", "Us" or "Our" in this Agreement) refers to SD Campus, Plot No-16, Block 7, Sector 5, Rajendra Nagar, Ghaziabad, Uttar Pradesh 201005.
                        Country refers to: Uttar Pradesh, India
                        Device means any device that can access the Service such as a computer, a cellphone or a digital tablet.
                        Personal Data is any information that relates to an identified or identifiable individual.
                        Service refers to the Application.
                    </div>
                </Box>
            </Modal>


        </div>
    )
}

export default DoubtPrivacyPolicy
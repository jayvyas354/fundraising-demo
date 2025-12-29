import React from 'react'
import {
    Modal,
    Box,

} from "@mui/material";

const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    boxShadow: 24,
    borderRadius: 2,
    p: 4,
};


const AddEditOrganization = ({ open, handleClose }) => {

    return (
        <Modal open={open} onClose={handleClose}>
            <Box sx={style}>

                <form className='orgs-form'>
                    <div className="org-header">
                        <h3>Create  Organization</h3>
                    </div>
                    <div className="org-con-details">
                        <div className="org-details">

                            <label htmlFor="Organizartion-logo">Organizartion-logo</label>
                            <input type="file" />

                            <label htmlFor="80GCertificate">80G Certificate</label>
                            <input type="file" />

                            <label htmlFor="trust Deed">Trust Deed</label>
                            <input type="file" />

                            <label htmlFor="organization name">Organization Name</label>
                            <input type="text" placeholder='Enter name' />

                            <label htmlFor="organization title">Organization Title</label>
                            <input type="text" placeholder='Enter title' />

                            <label htmlFor="tagline">Tagline</label>
                            <input type="text" placeholder='Enter tagline' />

                            <label htmlFor="tagline">Organization Email</label>
                            <input type="text" placeholder='Enter emial' />


                        </div>
                        <div className="contact-person-details"></div>
                    </div>
                </form>

            </Box>
        </Modal>
    )
}

export default AddEditOrganization
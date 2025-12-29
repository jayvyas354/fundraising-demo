import React, { useState } from 'react'
import AddIcon from '@mui/icons-material/Add';
import './organization.css'
import { Button } from '@mui/material';
import AddEditOrganization from './addEditOrganization/addEditOrganization';

const Organization = () => {
  const [open, setOpen] = useState(false)


  const handleClickOpen = () => {
    setOpen(true);
  }
  const handleClose = () => {
    setOpen(false);
  }
  return (
    <>
      <div className="organizaion-wraper">
        <div className="organization-container">
          <div className="organization-header">
            <div className="total-orgs">
              <h1>Total {2} Organization</h1>

              <input type="text" name="" id="" placeholder='Search Organization' />
              <Button variant="outlined" startIcon={<AddIcon />} onClick={handleClickOpen}>Organization</Button>
            </div>
          </div>
        </div>
      </div>

      {
        open ? <AddEditOrganization open={open} handleClose={handleClose} /> : ""
      }

    </>
  )
}

export default Organization
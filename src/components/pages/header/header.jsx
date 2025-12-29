import React, { useState } from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import AccountCircle from '@mui/icons-material/AccountCircle';
import Menu from '@mui/material/Menu';
import { MenuItem } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Header = () => {
    const [anchorEl, setAnchorEl] = useState(null);
    const navigate = useNavigate()
    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };


    const pages = [
        {
            lable: 'DashBoard',
            path: "/dashBoard"
        },
        {
            lable: 'Cities',
            path: '/cities'
        },
        {
            lable: 'Organization',
            path: "/organization"
        },
    ]
    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar
                position="static"
                sx={{
                    backgroundColor: '#1976d2',
                    boxShadow: '0 3px 10px rgba(0,0,0,0.15)'
                }}
            >
                <Toolbar>
                    <Typography
                        variant="h6"
                        sx={{
                            flexGrow: 1,
                            fontWeight: 600,
                            letterSpacing: '1px'
                        }}
                    >
                        SUPER ADMIN
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 2 }}>
                        {pages?.map((item, index) => (
                            <MenuItem key={index}
                                onClick={() => navigate(item.path)}
                                sx={{
                                    color: '#fff',
                                    '&:hover': {
                                        backgroundColor: 'rgba(255,255,255,0.15)'
                                    }
                                }}
                            >
                                {item.lable}
                            </MenuItem>
                        ))}
                    </Box>
                    <IconButton
                        size="large"
                        color="inherit"
                        sx={{
                            ml: 2,
                            '&:hover': {
                                backgroundColor: 'rgba(255,255,255,0.15)'
                            }
                        }}
                    >
                        <AccountCircle />
                    </IconButton>
                </Toolbar>
            </AppBar>
        </Box>
    )
}

export default Header;

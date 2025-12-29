import React from 'react'
import Header from './pages/header/header'
import { Outlet } from 'react-router-dom'

const LayOut = () => {
    return (
        <div>
            
            <Header />
            <Outlet />
        </div>
    )
}

export default LayOut 
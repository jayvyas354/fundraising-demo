

import { useContext } from 'react'
import { Navigate, Outlet, useNavigate } from 'react-router-dom'
import Header from './components/pages/header/header'
import { GlobleContext } from './globleContext'
import useGetMeUser from './components/hooks/getMeUser'

const LoginAuth = () => {
    const { token } = useContext(GlobleContext)
    const navigate = useNavigate()



    if (!token) {
        navigate('/')
    }


    return (
        <div>
            <Header />
            <Outlet />
        </div>
    )
}

export default LoginAuth
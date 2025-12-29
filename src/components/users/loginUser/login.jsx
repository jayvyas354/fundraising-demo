import React, { useEffect, useState } from "react";
import './login.css'
import { useContext } from 'react';


import axios from "axios";
import { GlobleContext } from "../../../globleContext.jsx";
import { Navigate, useNavigate } from "react-router-dom";
import useGetMeUser from "../../hooks/getMeUser.jsx";
import { setLocalStorage } from "../../../localhost.jsx";

const Login = () => {

    const navigate = useNavigate()
    const [loginData, setLoginData] = useState({})
    const { setToken } = useContext(GlobleContext)
    const { userData } = useGetMeUser()

    const handleInputChange = (event) => {
        const
            { target: { name, value }, } = event
        setLoginData((prev) => ({ ...prev, [name]: value }))
    }
    const handleLoginUser = async (event) => {
        event.preventDefault()
        try {
            const respons = await axios.post(`http://localhost:9000/api/auth/v2/login`, loginData)
            // localStorage.setItem("Token", JSON.stringify(respons.data.data.token));
            setLocalStorage(respons.data.data.token)
            setToken(respons.data.data.token)
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        if (userData?.role === "SUPER_ADMIN") {
            navigate('/dashboard')
        }
    }, [userData.role]);



    return (
        <div className="main-login-form">
            <div className="container">
                <div className="dialog">
                    <h2>Organizations</h2>
                </div>

                <form className="form" onSubmit={handleLoginUser}>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={loginData.email}
                            placeholder="Enter email"
                            onChange={handleInputChange}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            name="password"
                            id="password"
                            value={loginData.password}
                            placeholder="Enter password"
                            onChange={handleInputChange}
                        />
                    </div>
                    <button type="submit">Login</button>
                </form>

            </div>
        </div>
    );
};

export default Login;

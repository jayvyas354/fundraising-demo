import { Password } from "@mui/icons-material";
import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const GlobleContext = createContext();

export const GlobleProvider = ({ children }) => {

    const [token, setToken] = useState(null)
    const [loading, setLoading] = useState(true)


    useEffect(() => {
        const token = JSON.parse(localStorage.getItem("Token"))
        if (token) {
            setToken(token)
        }
        setLoading(false)
    }, [])

    return (
        <GlobleContext.Provider value={{ token, setToken, loading }}>
            {children}
        </GlobleContext.Provider>
    )

}
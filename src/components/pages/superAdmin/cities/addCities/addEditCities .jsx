import React, { useCallback, useEffect, useState } from "react";
import {
    Modal,
    Box,

} from "@mui/material";
import './addEditCities .css'
import { useForm } from "react-hook-form"

import { yupResolver } from "@hookform/resolvers/yup"
import { citiesSchema } from "./const";

import axios from "axios";
import { localhost } from "../../../../../localhost";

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


const AddEditCities = ({ open, handleClose, getAllCityData, isEdit, editData }) => {
    const [token, setToken] = useState(JSON.parse(localStorage.getItem("Token")))

    const { register, handleSubmit, setValue } = useForm({
        resolver: yupResolver(citiesSchema),
        defaultValues: {
            city: "",
            state: "",
            country: ""
        },
    }
    )

    useEffect(() => {
        if (editData) {
            setValue("city", editData?.city)
            setValue("state", editData?.state)
            setValue("country", editData?.country)
        }
    }, [editData, isEdit])
    const onSubmit = useCallback(async (values) => {
        if (isEdit) {
            try {
                const res = await axios.put(`${localhost}city/v2/${editData._id}`, values, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                })
                // console.log("🚀 ~ AddEditCities ~ res:", res)
                getAllCityData();
                handleClose()

            } catch (error) {
                console.log("🚀 ~ AddEditCities ~ error:", error)

            }
        }
        else {
            try {
                const res = await axios.post(`http://localhost:9000/api/city/v2`, values, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                })
                getAllCityData();
                handleClose()

            } catch (error) {
                console.log("🚀 ~ AddCities ~ error:", error)
            }
        }
    }, [])


    return (
        <Modal open={open} onClose={handleClose}>
            <Box sx={style}>
                <form className="city-form" onSubmit={handleSubmit(onSubmit)}>
                    <div className="city-header">
                        <h3> {isEdit ? "Edit City" : "Add City"}</h3>
                    </div>
                    <label>City Name</label>
                    <input
                        type="text"
                        placeholder="Enter City"
                        {...register("city")}
                    />

                    <label>State Name</label>
                    <input
                        type="text"
                        placeholder="Enter  State"
                        {...register("state")}
                    />

                    <label>Country Name</label>
                    <input
                        type="text"
                        placeholder="Enter Country"
                        {...register("country")}
                    />
                    <button type="submit">{isEdit ? "Update" : "Submit"}</button>
                </form>
            </Box>
        </Modal>

    );
};

export default AddEditCities;
